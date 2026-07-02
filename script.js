document.body.classList.add("js-enabled");

const projects = {
  physics: {
    type: "知识科普 / 专业信息通俗化",
    title: "《光栅200年：物理学的“光之密钥”》",
    desc: "面向中学生、大学生与物理爱好者，通过实验演示、理论讲解、三维建模、动画模拟和应用实例，将抽象的光栅知识转化为更易理解的视频内容。本人负责视频文案内容策划与剪辑。",
    layout: "articleCase",
    cover: "assets/images/physics-grating-cover.jpg",
    articleUrl: "https://mp.weixin.qq.com/s/XH5fkTSTCvtDz6jvdZJPZg",
    points: [
      {
        title: "内容目标",
        text: "降低光栅原理、发展历史和现实应用的理解门槛，兼顾知识准确性与观看体验。"
      },
      {
        title: "本人职责",
        text: "负责视频文案内容策划与剪辑：梳理知识结构和叙事顺序，将理论内容转化为画面、字幕与节奏清晰的视频表达。"
      },
      {
        title: "岗位迁移",
        text: "该项目形成了“理解专业资料—判断受众门槛—组织通俗脚本—完成视听表达”的内容转化经验，可迁移至健康科普内容制作。"
      },
      {
        title: "项目说明",
        text: "该作品为团队竞赛项目；视频文案内容策划与剪辑由本人完成，其他环节由团队成员协作完成。"
      }
    ]
  },

  one: {
    type: "短片视觉语言 / 情绪节奏",
    title: "One and Only 视觉叙事短片",
    desc: "以篮球训练为主要内容，通过黑白到彩色的画面变化、音乐节奏和镜头组织，展示短片视觉审美与情绪推进能力。",
    layout: "singleVideo",
    video: {
      src: "assets/videos/one-and-only.mp4",
      poster: "assets/images/one-and-only-cover.jpg"
    }
  },

  sports: {
    type: "信息流内容 / 数据反馈",
    title: "运动产品信息流短视频",
    desc: "面向抖音竖屏信息流场景完成素材制作，并结合后台播放与观看表现观察反馈，对开头吸引力、画面节奏和卖点信息进行调整。",
    layout: "videoAnalysis",
    video: {
      src: "assets/videos/sports-ad-version-b.mp4",
      poster: "assets/images/sports-ad-version-b-cover.jpg"
    },
    analysis: [
      {
        title: "内容定位",
        text: "面向竖屏信息流场景，呈现产品在日常训练中的真实使用感。"
      },
      {
        title: "开头设计",
        text: "用动作或训练痛点切入，减少铺垫，让用户快速理解主题。"
      },
      {
        title: "数据观察",
        text: "查看抖音后台播放与观看表现，识别影响继续观看的节奏节点。"
      },
      {
        title: "内容调整",
        text: "根据反馈调整镜头顺序、字幕密度和卖点出现时机，形成内容复盘。"
      }
    ],
    tags: ["9:16 竖屏", "抖音后台", "内容复盘", "实拍素材", "字幕包装"]
  },

  ai: {
    type: "AI Workflow / 素材生产流程",
    title: "AI 素材生成工作流",
    desc: "围绕信息流广告素材制作，将脚本生成、分镜拆解、提示词设计和素材库整理串成一条可复用的工作流。",
    layout: "workflow",
    flowchart: "assets/images/ai-workflow-flowchart.png",
    steps: [
      {
        title: "脚本 Agent",
        text: "根据产品卖点、用户痛点和投放场景，快速生成多个信息流广告脚本版本。"
      },
      {
        title: "分镜 Agent",
        text: "将脚本拆成镜头、字幕、素材类型与时长，方便直接进入拍摄或 AI 生成。"
      },
      {
        title: "提示词示例",
        text: "依据分镜整理可灵 / AI 视频提示词，统一产品细节、场景和镜头要求。"
      },
      {
        title: "素材库整理",
        text: "按 Hook、PainPoint、Product、Scene、Benefit、Proof、CTA 分类归档，便于后续复用和迭代。"
      }
    ]
  },

  rumble: {
    type: "创意广告短片 / 实拍 + AI",
    title: "《谁在轰隆隆》创意广告拍摄",
    desc: "围绕主角寻找怪声来源的黑色幽默创意，展示实拍调度、声音设计、分镜执行和 AI 辅助画面生成能力。",
    layout: "singleVideo",
    video: {
      src: "assets/videos/rumble-ad.mp4",
      poster: "assets/images/rumble-cover.jpg"
    }
  }
};

const revealItems = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 40, 260)}ms`;
  observer.observe(item);
});

const cards = document.querySelectorAll(".work-card");
const modal = document.getElementById("projectModal");
const modalType = document.getElementById("modalType");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalVideoWrap = document.getElementById("modalVideoWrap");
const modalClose = document.querySelector(".modal-close");
const modalBackdrop = document.querySelector(".modal-backdrop");

function renderSingleVideo(data) {
  return `
    <div class="modal-single-video-wrap">
      <video class="modal-video modal-main-video" controls playsinline preload="metadata" poster="${data.video.poster}">
        <source src="${data.video.src}" type="video/mp4" />
        你的浏览器不支持视频播放。
      </video>
    </div>
  `;
}

function renderVideoAnalysis(data) {
  return `
    <div class="sports-analysis-layout">
      <div class="modal-video-item vertical sports-video-left no-caption">
        <video class="modal-video" controls playsinline preload="metadata" poster="${data.video.poster}">
          <source src="${data.video.src}" type="video/mp4" />
          你的浏览器不支持视频播放。
        </video>
      </div>

      <div class="analysis-panel">
        <div class="analysis-header">
          <p class="eyebrow">Creative Structure</p>
          <h3>视频结构解析</h3>
          <p>从内容定位、开头设计、数据观察和调整动作四个方面复盘素材。</p>
        </div>

        <div class="analysis-chip-row">
          ${data.tags.map(tag => `<span>${tag}</span>`).join("")}
        </div>

        <div class="analysis-list">
          ${data.analysis.map(item => `
            <section>
              <h4>${item.title}</h4>
              <p>${item.text}</p>
            </section>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

function renderWorkflow(data) {
  return `
    <div class="workflow-panel">
      <div class="workflow-intro">
        <p class="eyebrow">AI Production Pipeline</p>
        <h3>从创意到素材库的生产流程</h3>
      </div>

      <figure class="workflow-figure">
        <img src="${data.flowchart}" alt="AI 素材生成工作流流程图" />
        <figcaption>脚本生成 → 分镜拆解 → 提示词设计 → 素材分类沉淀</figcaption>
      </figure>
    </div>
  `;
}

function renderArticleCase(data) {
  return `
    <div class="article-case-layout">
      <div class="article-cover-link">
        <img src="${data.cover}" alt="${data.title}项目封面" />
        <a class="article-cover-button" href="${data.articleUrl}" target="_blank" rel="noopener noreferrer" aria-label="观看《光栅200年》完整视频">
          <span class="article-play-icon" aria-hidden="true">▶</span>
          <span>观看完整视频</span>
        </a>
      </div>

      <div class="analysis-panel article-case-panel">
        <div class="analysis-header">
          <p class="eyebrow">Knowledge Translation</p>
          <h3>从专业知识到大众内容</h3>
          <p>以真实竞赛项目说明知识理解、受众适配与视听表达能力。</p>
        </div>

        <div class="analysis-chip-row">
          <span>文案策划</span><span>视频剪辑</span><span>物理科普</span><span>团队项目</span>
        </div>

        <div class="analysis-list">
          ${data.points.map(item => `
            <section>
              <h4>${item.title}</h4>
              <p>${item.text}</p>
            </section>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

function openModal(key) {
  const data = projects[key];
  if (!data) return;

  modalType.textContent = data.type;
  modalTitle.textContent = data.title;
  modalDesc.textContent = data.desc;

  if (data.layout === "articleCase") {
    modalVideoWrap.innerHTML = renderArticleCase(data);
  } else if (data.layout === "singleVideo") {
    modalVideoWrap.innerHTML = renderSingleVideo(data);
  } else if (data.layout === "videoAnalysis") {
    modalVideoWrap.innerHTML = renderVideoAnalysis(data);
  } else if (data.layout === "workflow") {
    modalVideoWrap.innerHTML = renderWorkflow(data);
  } else {
    modalVideoWrap.innerHTML = "";
  }

  modalVideoWrap.hidden = false;
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  modalVideoWrap.querySelectorAll("video").forEach((video) => {
    video.pause();
    video.currentTime = 0;
  });
}

cards.forEach((card) => {
  card.addEventListener("click", () => openModal(card.dataset.project));
});

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("active"));
});

document.querySelectorAll(".work-card").forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -4;
    const rotateY = ((x / rect.width) - 0.5) * 4;
    card.style.transform = `translateY(-8px) scale(1.01) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});


// Apple-style motion enhancement init
window.addEventListener("DOMContentLoaded", () => {
  requestAnimationFrame(() => {
    document.body.classList.add("motion-ready");
  });
});
