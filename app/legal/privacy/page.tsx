import Link from 'next/link';

export const metadata = {
  title: '隐私政策 · 廓拉 KORA',
  description: '廓拉 KORA 隐私政策，说明我们如何处理你的邮箱、Cookie 与第三方服务数据。',
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-kora-black text-kora-cream px-6 py-20">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-kora-gold/70 hover:text-kora-gold text-sm">
          ← 返回廓拉
        </Link>

        <h1 className="mt-8 text-4xl md:text-5xl font-serif text-kora-gold">隐私政策</h1>
        <p className="mt-3 text-kora-cream/55 text-sm tracking-[0.2em] font-display italic">
          Privacy Policy · 最后更新：2026 年 5 月
        </p>

        <div className="mt-10 space-y-10 text-kora-cream/85 leading-relaxed">
          <section>
            <h2 className="text-xl font-serif text-kora-gold mb-3">一、我们是谁</h2>
            <p>
              廓拉 KORA（以下简称"我们"或"廓拉"）是一个面向藏区文化兴趣者的内容网站。本站不属于旅行社、医疗机构或金融机构。本政策说明我们如何处理你访问本站时产生的数据。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-kora-gold mb-3">二、我们收集什么</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-kora-gold/80">邮箱地址：</strong>仅当你主动订阅"廓拉信件"时收集，用于发送内容更新。任何时候可点击邮件底部"退订"链接停止接收。
              </li>
              <li>
                <strong className="text-kora-gold/80">匿名访问数据：</strong>包括 IP（用于反作弊与统计）、浏览器版本、访问页面，由 Cloudflare / Vercel Analytics 自动记录。我们不将其与个人身份关联。
              </li>
              <li>
                <strong className="text-kora-gold/80">Cookie：</strong>本站只使用 Web 必要的会话 Cookie（保存你的滚动位置、决策器状态），不使用跨站追踪 Cookie，不接入广告联盟。
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-serif text-kora-gold mb-3">三、我们不收集什么</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>姓名、电话、身份证号、家庭住址、银行账户</li>
              <li>支付信息（v1 阶段所有交易跳转至第三方平台完成）</li>
              <li>位置信息（除你主动选择"出发城市"等向导问题）</li>
              <li>"我适合转山吗"决策器的答案——仅在你的浏览器内本地处理，不上传到我们的服务器</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-serif text-kora-gold mb-3">四、我们与谁共享</h2>
            <p className="mb-3">廓拉不会出售、出租、交换你的个人信息。仅在以下三种情况下会有少量数据传递给第三方：</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-kora-gold/80">基础设施服务商：</strong>Vercel（托管）、Cloudflare（CDN / DNS）、邮件服务商（如使用，例如 Resend / Mailchimp）。这些服务商均签署数据处理协议。
              </li>
              <li>
                <strong className="text-kora-gold/80">领队 / 工匠对接：</strong>当你主动联系"认证领队"或"信物"商家时，我们会将你的咨询内容转给对方。对方处理你的信息时遵循其自身隐私政策。
              </li>
              <li>
                <strong className="text-kora-gold/80">法律义务：</strong>仅在中国大陆司法机关依法要求时配合。
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-serif text-kora-gold mb-3">五、你的权利</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>查阅、更正、删除我们持有的关于你的任何数据</li>
              <li>随时退订邮件订阅</li>
              <li>反对我们处理你的数据，要求停止处理</li>
              <li>要求获取你的数据副本</li>
            </ul>
            <p className="mt-3">
              所有上述请求请发邮件至 <a href="mailto:hello@kora.example" className="text-kora-gold hover:underline">hello@kora.example</a>，我们会在 7 个工作日内处理。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-kora-gold mb-3">六、未成年人</h2>
            <p>
              本站不主动面向 16 岁以下用户。若你是未成年人的监护人并发现你的孩子向本站提供了个人信息，请联系我们，我们会立即删除。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-kora-gold mb-3">七、政策更新</h2>
            <p>
              我们可能根据业务和法律变化更新本政策。如发生重大变更，我们会在网站显著位置提示并通过订阅邮箱告知。当前版本以本页"最后更新"日期为准。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-kora-gold mb-3">八、联系我们</h2>
            <p>
              邮箱 · <a href="mailto:hello@kora.example" className="text-kora-gold hover:underline">hello@kora.example</a><br />
              微信 · kora-pilgrim
            </p>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-kora-gold/15 text-kora-cream/45 text-sm flex items-center justify-between">
          <Link href="/legal/terms" className="hover:text-kora-gold transition">
            用户协议 →
          </Link>
          <Link href="/" className="hover:text-kora-gold transition">
            ← 返回廓拉
          </Link>
        </div>
      </div>
    </main>
  );
}
