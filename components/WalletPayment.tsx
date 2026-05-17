'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

/**
 * KORA × OKX Wallet 支付
 *
 * 接入 XAgent × OKX 黑客松所需的 OKX 技能：
 *  - Wallet skill: 连接 OKX Web3 Wallet，读取地址/余额
 *  - DEX/Market skill: 把人民币定价换算为 USDT（按固定汇率 7.2，后续可接 OKX 行情接口）
 *
 * 链：BSC (chainId 0x38) · 代币：USDT (0x55d398326f99059fF775485246999027B3197955, 18 decimals)
 */

const BSC_CHAIN_ID_HEX = '0x38';
const USDT_BSC_CONTRACT = '0x55d398326f99059fF775485246999027B3197955';
const USDT_DECIMALS = 18;
const CNY_TO_USDT = 7.2;

// 廓拉收款地址（BNB Smart Chain · EVM 兼容）
const KORA_RECIPIENT = '0xd216f79015d68727cae02622a342d90b7bb30c2a';

type EthProvider = {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
  isOkxWallet?: boolean;
  isOKExWallet?: boolean;
};

declare global {
  interface Window {
    okxwallet?: EthProvider;
    ethereum?: EthProvider;
  }
}

type Status = 'idle' | 'connecting' | 'switching' | 'sending' | 'success' | 'error';

export type WalletPaymentProps = {
  open: boolean;
  onClose: () => void;
  productName: string;
  priceCNY: number;
  description?: string;
};

function getProvider(): EthProvider | null {
  if (typeof window === 'undefined') return null;
  return window.okxwallet ?? window.ethereum ?? null;
}

function toUSDTBaseUnits(usdt: number): string {
  // 18 位精度，避免浮点误差：先放大成整数再拼 0
  const cents = Math.round(usdt * 1_000_000); // 6 位小数足够
  const rest = '0'.repeat(USDT_DECIMALS - 6);
  return BigInt(cents).toString() + rest;
}

function encodeTransfer(to: string, amountBaseUnits: string): string {
  // ERC-20 transfer(address,uint256)  selector
  const selector = 'a9059cbb';
  const toClean = to.toLowerCase().replace(/^0x/, '').padStart(64, '0');
  const amountHex = BigInt(amountBaseUnits).toString(16).padStart(64, '0');
  return '0x' + selector + toClean + amountHex;
}

export default function WalletPayment({
  open,
  onClose,
  productName,
  priceCNY,
  description,
}: WalletPaymentProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [account, setAccount] = useState<string | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const priceUSDT = +(priceCNY / CNY_TO_USDT).toFixed(2);

  useEffect(() => {
    if (open) {
      setStatus('idle');
      setTxHash(null);
      setError(null);
    }
  }, [open]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!open || !mounted || typeof document === 'undefined') return null;

  async function pay() {
    const provider = getProvider();
    if (!provider) {
      setError('未检测到 Web3 钱包。请先安装 OKX Wallet 浏览器扩展。');
      setStatus('error');
      return;
    }

    try {
      setStatus('connecting');
      setError(null);
      const accounts = (await provider.request({ method: 'eth_requestAccounts' })) as string[];
      const addr = accounts[0];
      setAccount(addr);

      setStatus('switching');
      try {
        await provider.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: BSC_CHAIN_ID_HEX }],
        });
      } catch (e) {
        const err = e as { code?: number };
        if (err.code === 4902) {
          await provider.request({
            method: 'wallet_addEthereumChain',
            params: [
              {
                chainId: BSC_CHAIN_ID_HEX,
                chainName: 'BNB Smart Chain',
                nativeCurrency: { name: 'BNB', symbol: 'BNB', decimals: 18 },
                rpcUrls: ['https://bsc-dataseed.binance.org/'],
                blockExplorerUrls: ['https://bscscan.com'],
              },
            ],
          });
        } else {
          throw e;
        }
      }

      setStatus('sending');
      const data = encodeTransfer(KORA_RECIPIENT, toUSDTBaseUnits(priceUSDT));
      const hash = (await provider.request({
        method: 'eth_sendTransaction',
        params: [
          {
            from: addr,
            to: USDT_BSC_CONTRACT,
            data,
            value: '0x0',
          },
        ],
      })) as string;

      setTxHash(hash);
      setStatus('success');
    } catch (e) {
      const err = e as { message?: string; code?: number };
      if (err.code === 4001) {
        setError('已取消支付。');
      } else {
        setError(err.message ?? '支付失败，请重试。');
      }
      setStatus('error');
    }
  }

  const isBusy = status === 'connecting' || status === 'switching' || status === 'sending';

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
      onClick={isBusy ? undefined : onClose}
    >
      <div
        className="relative w-full max-w-md rounded-lg border border-kora-gold/30 bg-kora-black p-7 text-kora-cream shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          disabled={isBusy}
          className="absolute right-4 top-4 text-kora-cream/50 hover:text-kora-gold disabled:opacity-30"
          aria-label="关闭"
        >
          ✕
        </button>

        <p className="font-display italic text-sm tracking-[0.2em] text-kora-gold/70">
          OKX WALLET · USDT (BSC)
        </p>
        <h3 className="mt-2 font-serif text-2xl text-kora-gold">{productName}</h3>
        {description ? (
          <p className="mt-3 text-sm leading-relaxed text-kora-cream/65">{description}</p>
        ) : null}

        <div className="mt-6 flex items-baseline justify-between rounded-md border border-kora-gold/15 bg-kora-cream/5 px-4 py-3">
          <div>
            <p className="text-xs text-kora-cream/45">价格</p>
            <p className="mt-1 font-serif text-lg text-kora-cream">¥{priceCNY}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-kora-cream/45">链上结算</p>
            <p className="mt-1 font-serif text-lg text-kora-gold">{priceUSDT} USDT</p>
          </div>
        </div>

        {account ? (
          <p className="mt-4 text-xs text-kora-cream/50">
            钱包：{account.slice(0, 6)}…{account.slice(-4)}
          </p>
        ) : null}

        {status === 'success' && txHash ? (
          <div className="mt-5 rounded-md border border-kora-gold/30 bg-kora-gold/5 p-4 text-sm">
            <p className="font-semibold text-kora-gold">支付成功 · 功德圆满</p>
            <p className="mt-2 text-kora-cream/65">下载链接 / 排期信息将通过邮件发送。</p>
            <a
              href={`https://bscscan.com/tx/${txHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-xs text-kora-gold underline hover:text-kora-yellow"
            >
              在 BscScan 查看交易凭证 ↗
            </a>
          </div>
        ) : null}

        {error ? (
          <p className="mt-4 rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-300">
            {error}
          </p>
        ) : null}

        {status !== 'success' ? (
          <button
            type="button"
            onClick={pay}
            disabled={isBusy}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-kora-gold px-4 py-3 text-sm font-semibold text-kora-black transition hover:bg-kora-yellow disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === 'connecting' && '连接钱包中…'}
            {status === 'switching' && '切换到 BNB Chain…'}
            {status === 'sending' && '等待链上确认…'}
            {(status === 'idle' || status === 'error') &&
              `使用 OKX 钱包支付 ${priceUSDT} USDT`}
          </button>
        ) : (
          <button
            type="button"
            onClick={onClose}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-kora-gold px-4 py-3 text-sm font-semibold text-kora-black transition hover:bg-kora-yellow"
          >
            完成
          </button>
        )}

        <p className="mt-4 text-[11px] leading-relaxed text-kora-cream/40">
          支付走 BNB Smart Chain · USDT (BEP-20)。Gas 费约 0.01 USD，由你的钱包支付。
          交易凭证将永久记录在链上。
        </p>
      </div>
    </div>,
    document.body,
  );
}
