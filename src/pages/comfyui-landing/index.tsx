import React from 'react';

const container: React.CSSProperties = {
  minHeight: '844px',
  width: '100%',
  overflowX: 'hidden',
  background: '#0A0F1F',
  padding: 16,
};

const page: React.CSSProperties = {
  minHeight: '812px',
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
  background: 'linear-gradient(180deg, #0A0F1F 0%, #121938 45%, #0D1330 100%)',
};

const pill: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  borderRadius: 999,
  border: '1px solid rgba(123,165,255,0.35)',
  background: 'rgba(41,62,122,0.35)',
  padding: '6px 10px',
};

const sectionCard: React.CSSProperties = {
  borderRadius: 14,
  border: '1px solid rgba(120,153,230,0.28)',
  background: 'rgba(11,21,53,0.95)',
  padding: 14,
};

const smallTag: React.CSSProperties = {
  borderRadius: 999,
  background: '#1A275A',
  padding: '6px 9px',
  fontSize: 11,
  lineHeight: '16px',
  color: '#CDE0FF',
};

const statCard: React.CSSProperties = {
  flex: 1,
  borderRadius: 14,
  border: '1px solid rgba(145,173,245,0.24)',
  background: 'rgba(26,37,83,0.72)',
  padding: 12,
};

const buttonPrimary: React.CSSProperties = {
  borderRadius: 10,
  background: '#6BE2A9',
  padding: '10px 14px',
  border: 'none',
  color: '#09211A',
  fontSize: 12,
  fontWeight: 700,
};

const buttonSecondary: React.CSSProperties = {
  borderRadius: 10,
  border: '1px solid rgba(255,255,255,0.18)',
  background: 'rgba(255,255,255,0.08)',
  padding: '10px 14px',
  color: '#D9E4FF',
  fontSize: 12,
  fontWeight: 600,
};

const ComfyUILandingPage: React.FC = () => {
  return (
    <div style={container}>
      <div style={page}>
        <section style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0' }}>
          <div style={pill}>
            <div style={{ width: 8, height: 8, borderRadius: 999, background: '#35F2A1' }} />
            <span style={{ fontSize: 12, lineHeight: '16px', color: '#CFE1FF' }}>ComfyUI API Workflow</span>
          </div>
          <span style={{ fontSize: 11, lineHeight: '16px', color: '#8FA4D7' }}>v1.0</span>
        </section>

        <section
          style={{
            borderRadius: 20,
            border: '1px solid rgba(154,184,255,0.35)',
            padding: 18,
            background: 'linear-gradient(145deg, rgba(44,74,180,0.55) 0%, rgba(20,29,63,0.9) 65%)',
          }}
        >
          <h1 style={{ fontSize: 29, lineHeight: 1.05, color: '#F4F7FF' }}>用 API 让 ComfyUI 自动化跑图</h1>
          <p style={{ marginTop: 12, fontSize: 13, lineHeight: 1.5, color: '#C2D1F4' }}>
            批量生成、失败重试、队列调度、结果回传，一套流程从 Prompt 到产物自动闭环。
          </p>
          <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
            <button type="button" style={buttonPrimary}>立即接入</button>
            <button type="button" style={buttonSecondary}>查看 Demo</button>
          </div>
        </section>

        <section style={{ borderRadius: 16, border: '1px solid rgba(129,161,239,0.24)', background: 'rgba(13,21,51,0.92)', padding: 14 }}>
          <h2 style={{ fontSize: 12, lineHeight: '16px', color: '#9EB4E9' }}>自动化链路</h2>
          <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <span style={smallTag}>Webhook</span>
            <span style={smallTag}>Queue API</span>
            <span style={smallTag}>GPU Worker</span>
            <span style={smallTag}>Result Store</span>
          </div>
          <p style={{ marginTop: 8, fontSize: 12, lineHeight: 1.5, color: '#B6C8F2' }}>
            接收任务 → 调度工作流 JSON → 轮询执行状态 → 回调下载 URL。
          </p>
        </section>

        <section style={{ display: 'flex', gap: 10 }}>
          {[
            { value: '10k+', label: '日任务吞吐' },
            { value: '99.2%', label: '成功率' },
            { value: '2.3x', label: '提效倍率' },
          ].map((item) => (
            <div key={item.label} style={statCard}>
              <div style={{ fontSize: 18, lineHeight: '22px', color: '#F0F5FF' }}>{item.value}</div>
              <div style={{ marginTop: 4, fontSize: 11, lineHeight: '16px', color: '#9EB2E0' }}>{item.label}</div>
            </div>
          ))}
        </section>

        <section style={{ padding: '2px' }}>
          <h2 style={{ fontSize: 18, lineHeight: '22px', color: '#ECF2FF' }}>核心能力</h2>
          <p style={{ marginTop: 4, fontSize: 12, lineHeight: '16px', color: '#9CB2E6' }}>面向批量生成场景的 API 级自动化基础设施</p>
        </section>

        <section style={sectionCard}>
          <h3 style={{ fontSize: 14, lineHeight: '18px', color: '#E9F0FF' }}>多工作流模板</h3>
          <p style={{ marginTop: 6, fontSize: 12, lineHeight: 1.5, color: '#B3C4ED' }}>按业务场景切换 txt2img、img2img、ControlNet 等模板，统一参数入口。</p>
        </section>

        <section style={sectionCard}>
          <h3 style={{ fontSize: 14, lineHeight: '18px', color: '#E9F0FF' }}>自动重试与熔断</h3>
          <p style={{ marginTop: 6, fontSize: 12, lineHeight: 1.5, color: '#B3C4ED' }}>超时自动重试，节点异常触发熔断保护，避免 GPU 资源被坏任务持续占用。</p>
        </section>

        <section style={sectionCard}>
          <h3 style={{ fontSize: 14, lineHeight: '18px', color: '#E9F0FF' }}>结果回传与归档</h3>
          <p style={{ marginTop: 6, fontSize: 12, lineHeight: 1.5, color: '#B3C4ED' }}>生成完成后自动上传对象存储，回调业务系统并记录完整追踪日志。</p>
        </section>

        <section>
          <h2 style={{ fontSize: 18, lineHeight: '22px', color: '#ECF2FF' }}>4 步自动化流程</h2>
        </section>

        <section
          style={{
            borderRadius: 16,
            border: '1px solid rgba(153,181,250,0.35)',
            padding: 14,
            background: 'linear-gradient(160deg, rgba(93,125,230,0.26), rgba(15,24,58,0.9))',
          }}
        >
          <p style={{ fontSize: 12, lineHeight: '16px', color: '#DCE7FF' }}>1. 接收任务：`prompt + workflow_id`</p>
          <p style={{ marginTop: 8, fontSize: 12, lineHeight: '16px', color: '#DCE7FF' }}>2. 组装 JSON：注入参数与种子</p>
          <p style={{ marginTop: 8, fontSize: 12, lineHeight: '16px', color: '#DCE7FF' }}>3. 提交队列：调用 `/prompt` 并追踪状态</p>
          <p style={{ marginTop: 8, fontSize: 12, lineHeight: '16px', color: '#DCE7FF' }}>4. 回传结果：上传并 callback 业务端</p>
        </section>

        <section style={{ borderRadius: 16, border: '1px solid rgba(107,226,169,0.45)', background: 'rgba(107,226,169,0.14)', padding: 14 }}>
          <h3 style={{ fontSize: 16, lineHeight: '20px', color: '#DFFFEF' }}>准备把 ComfyUI 接入生产？</h3>
          <p style={{ marginTop: 8, fontSize: 12, lineHeight: '16px', color: '#CDEEE0' }}>获取 API 接入清单和可复用工作流模板。</p>
          <button
            type="button"
            style={{
              marginTop: 8,
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 10,
              border: 'none',
              background: '#6BE2A9',
              padding: '11px',
              fontSize: 12,
              fontWeight: 700,
              color: '#103025',
            }}
          >
            获取接入文档
          </button>
        </section>
      </div>
    </div>
  );
};

export default ComfyUILandingPage;
