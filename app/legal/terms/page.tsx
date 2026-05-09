import Link from 'next/link';

export const metadata = {
  title: '用户协议 · 廓拉 KORA',
  description: '廓拉 KORA 用户协议，说明本站内容的性质、责任范围与使用条款。',
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-kora-black text-kora-cream px-6 py-20">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-kora-gold/70 hover:text-kora-gold text-sm">
          ← 返回廓拉
        </Link>

        <h1 className="mt-8 text-4xl md:text-5xl font-serif text-kora-gold">用户协议</h1>
        <p className="mt-3 text-kora-cream/55 text-sm tracking-[0.2em] font-display italic">
          Terms of Service · 最后更新：2026 年 5 月
        </p>

        <div className="mt-10 space-y-10 text-kora-cream/85 leading-relaxed">
          <section>
            <h2 className="text-xl font-serif text-kora-gold mb-3">一、本站性质</h2>
            <p>
              廓拉 KORA 是一个面向藏区文化兴趣者的<strong className="text-kora-gold/85">非营利文化内容网站</strong>，提供与藏区文化、转山朝圣、地理人文相关的图文与视频整理。我们<strong className="text-kora-gold/85">不是旅行社、不是医疗机构、不是金融顾问、不是宗教组织</strong>。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-kora-gold mb-3">二、内容免责声明</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>本站所有内容（包括文化解读、路线信息、健康建议、装备清单）<strong className="text-kora-gold/85">仅作为经验分享和文化交流</strong>，不构成专业医疗建议、法律建议或投资建议。</li>
              <li>关于高反、心血管、装备的建议须以你的个人医生意见为准。涉及实际出发的决策请<strong className="text-kora-gold/85">务必先咨询有资质的医生 / 旅行社</strong>。</li>
              <li>"我适合转山吗"决策器的输出是基于公开经验整理的判断参考，不替代专业医疗评估。任何因依据本站内容而做出的旅行决策造成的后果，由用户自行承担。</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-serif text-kora-gold mb-3">三、第三方服务</h2>
            <p className="mb-3">廓拉网站可能提供以下第三方链接或对接：</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-kora-gold/85">认证领队：</strong>本站推荐的领队均与持牌旅行社或个人工作室合作。实际签约、收款、保险与责任由领队 / 旅行社方面承担，廓拉<strong className="text-kora-gold/85">仅作为推荐方</strong>，不是合同当事人。</li>
              <li><strong className="text-kora-gold/85">信物（实物）：</strong>实物商品的销售、发货、售后由对应电商平台（淘宝 / 微店 / 工匠合作店铺）按其平台规则处理。</li>
              <li><strong className="text-kora-gold/85">影像下载：</strong>原图版权属于摄影师本人。下载者仅获得个人使用许可，未经书面授权不得用于商业用途。</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-serif text-kora-gold mb-3">四、知识产权</h2>
            <p>
              本站原创内容（包括文字、决策器、交互组件、视觉设计）的著作权归廓拉 KORA 所有。引用第三方内容（如电影台词、纪录片片段、摄影作品）已注明出处或获得授权。<br />
              个人非商业使用允许"署名 + 链接回原文"的转载；商业使用、改编、二次售卖须事先取得书面授权。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-kora-gold mb-3">五、用户行为规范</h2>
            <p className="mb-3">在使用本站时，请你遵守：</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>不发布、传播违反中华人民共和国法律法规的内容</li>
              <li>不冒充他人身份联系认证领队 / 工匠</li>
              <li>不利用本站对未成年人传教或进行任何形式的劝服</li>
              <li>不利用决策器或邮件系统进行垃圾信息投递</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-serif text-kora-gold mb-3">六、风险自担条款</h2>
            <p>
              <strong className="text-kora-gold/85">进藏旅行存在客观风险</strong>，包括但不限于：高原反应、高寒失温、迷路、交通意外、宗教节庆冲突、自然灾害等。无论你是否参考本站内容，最终的出发决策与风险承担由你本人负责。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-kora-gold mb-3">七、限制责任</h2>
            <p>
              在法律允许的最大范围内，廓拉对你因使用本站内容产生的任何直接、间接、附带损失不承担责任。如本站存在事实错误，欢迎通过邮箱反馈。我们会核实后修正。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-kora-gold mb-3">八、协议修改</h2>
            <p>
              我们保留随时修改本协议的权利。修改后会在本页"最后更新"日期处更新。继续使用本站即视为同意修改后的协议。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-kora-gold mb-3">九、适用法律</h2>
            <p>
              本协议适用中华人民共和国法律。如发生争议，应通过友好协商解决；协商不成的，提交廓拉运营所在地有管辖权的法院处理。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-kora-gold mb-3">十、联系我们</h2>
            <p>
              邮箱 · <a href="mailto:hello@kora.example" className="text-kora-gold hover:underline">hello@kora.example</a><br />
              微信 · kora-pilgrim
            </p>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-kora-gold/15 text-kora-cream/45 text-sm flex items-center justify-between">
          <Link href="/legal/privacy" className="hover:text-kora-gold transition">
            ← 隐私政策
          </Link>
          <Link href="/" className="hover:text-kora-gold transition">
            返回廓拉 →
          </Link>
        </div>
      </div>
    </main>
  );
}
