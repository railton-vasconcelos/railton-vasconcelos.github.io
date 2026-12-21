const PROJECTS = [
  {
    id: "atlas-platform",
    title: "ATLAS Platform",
    visibility: "private",
    label: "Case study privado",
    description:
      "Plataforma self-hosted para gestão de infraestrutura, inventário Proxmox, IPAM, terminal SSH web auditado e servidor MCP para diagnóstico seguro.",
    tags: ["Go (Fiber)", "React", "TypeScript", "PostgreSQL", "Redis", "OIDC", "MCP"],
    caseUrl: "https://github.com/railton-vasconcelos/railton-vasconcelos/blob/main/case-studies/atlas-platform.md",
    caseStudy: {
      problem:
        "Equipes de infraestrutura self-hosted costumam operar com inventário em planilhas, gestão manual de IPs, acesso SSH sem trilha de auditoria e deploy fragmentado entre múltiplos hosts Proxmox.",
      flow: [
        "Operador (OIDC)",
        "React + xterm.js",
        "API Go / Fiber",
        "PostgreSQL (pgcrypto) & Redis",
        "Proxmox / Hosts Linux"
      ],
      decisions: [
        "Credenciais criptografadas em repouso com pgcrypto e chave de vault desacoplada do banco.",
        "Deploy Blue/Green zero-downtime promovendo exatamente o mesmo digest imutável (@sha256) validado em staging.",
        "RBAC, trilha de auditoria para sessões SSH e ações administrativas, além de varredura de segredos contínua.",
        "Servidor MCP integrado para consulta e diagnóstico assistido sem expor acesso irrestrito."
      ]
    }
  },
  {
    id: "nimbus-platform",
    title: "Nimbus Platform",
    visibility: "public",
    label: "Público · MIT",
    description:
      "Sistema web de transporte universitário com inscrições semanais, fila de espera automatizada, chamada de embarque e deploy containerizado com Caddy.",
    tags: ["Django 5.1", "Python", "HTMX", "Tailwind CSS", "Docker", "Caddy"],
    repoUrl: "https://github.com/railton-vasconcelos/nimbus-platform"
  },
  {
    id: "nexo-billing",
    title: "Nexo Billing",
    visibility: "public",
    label: "Público",
    description:
      "Gestão de rateio residencial com captura automática de faturas Enel Ceará, validação Pix local e lembretes/cobranças via Evolution API.",
    tags: ["FastAPI", "Python", "React", "TypeScript", "SQLAlchemy", "Evolution API"],
    repoUrl: "https://github.com/railton-vasconcelos/nexo-billing"
  },
  {
    id: "themis",
    title: "THEMIS",
    visibility: "private",
    label: "Case study privado",
    description:
      "Sistema institucional (ATLab/UFC) de gestão de projetos, equipamentos e emissão de termos de empréstimo e cautela com templates .docx e assinatura de PDFs.",
    tags: ["Python", "TypeScript", "Docker", "OIDC (PKCE)", "Alembic", "PDF"],
    caseUrl: "https://github.com/railton-vasconcelos/railton-vasconcelos/blob/main/case-studies/themis.md",
    caseStudy: {
      problem:
        "Em laboratórios de pesquisa com dezenas de equipamentos compartilhados, o controle de empréstimos e termos de responsabilidade costuma depender de documentos manuais e difícil rastreabilidade.",
      flow: [
        "Pesquisador (OIDC + PKCE)",
        "Frontend TS",
        "API Python",
        "Templates .docx → PDF",
        "Banco + Logs de auditoria"
      ],
      decisions: [
        "Hardening de upload de templates .docx com limites explícitos contra zip bomb antes do processamento.",
        "Integração OIDC com PKCE e expiração de sessão por inatividade e tempo absoluto.",
        "Tokens de assinatura com TTL curto e rate limiting independente em endpoints públicos.",
        "Trilha de auditoria para emissão de termos, empréstimos e alterações de inventário."
      ]
    }
  },
  {
    id: "ru-web-cardapio",
    title: "RU Web Cardápio",
    visibility: "public",
    label: "Público · MIT",
    description:
      "Automação do cardápio semanal do RU UFC (Fortaleza) com scraping, geração de imagem PNG em alta resolução e disparo agendado via Evolution API.",
    tags: ["TypeScript", "Docker", "Satori", "Cheerio", "Web Scraping"],
    repoUrl: "https://github.com/railton-vasconcelos/ru-web-cardapio"
  },
  {
    id: "kellynha-makeup11",
    title: "Kellynha Makeup 11",
    visibility: "private",
    label: "Case study privado",
    description:
      "Aplicativo Android comercial de pedidos, clientes, estoque e fluxo de caixa com sincronização em nuvem e atualizações OTA automatizadas via CI.",
    tags: ["React", "TypeScript", "Capacitor", "Firebase", "Android", "OTA"],
    caseUrl: "https://github.com/railton-vasconcelos/railton-vasconcelos/blob/main/case-studies/kellynha-makeup11.md",
    caseStudy: {
      problem:
        "Pequenos negócios de varejo perdem controle de estoque, pedidos em aberto e fluxo de caixa quando dependem apenas de anotações ou planilhas no celular.",
      flow: [
        "App Android (Capacitor)",
        "Firebase / Firestore",
        "GitHub Actions CI",
        "Artefatos OTA (versao.json)"
      ],
      decisions: [
        "Distribuição OTA desacoplada: código-fonte privado enquanto apenas o bundle web compilado é publicado.",
        "Fluxo de operação mobile enxuto para registrar pedido, baixar estoque e acompanhar caixa em poucos toques.",
        "Pipelines separados para CI, validação em emulador e publicação de versão."
      ]
    }
  },
  {
    id: "triunfo-os",
    title: "Triunfo OS",
    visibility: "public",
    label: "Público",
    description:
      "Especificação e protótipo de PWA para emissão de Relatórios de Visita Técnica (OS) com assinatura na tela e geração de PDF A4.",
    tags: ["PWA", "PDF", "Field Service", "Product Design"],
    repoUrl: "https://github.com/railton-vasconcelos/triunfo-os"
  },
  {
    id: "sync-clipboard",
    title: "Sync Clipboard",
    visibility: "public",
    label: "Público · MIT",
    description:
      "Guia e scripts para sincronização de área de transferência entre Android e Linux, com instaladores distribuídos via GitHub Releases.",
    tags: ["Shell", "Android", "Linux", "Automation"],
    repoUrl: "https://github.com/railton-vasconcelos/sync-clipboard"
  }
];

const grid = document.getElementById("projects-grid");
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
const dialog = document.getElementById("case-dialog");
const dialogTitle = document.getElementById("dialog-title");
const dialogBadge = document.getElementById("dialog-badge");
const dialogBody = document.getElementById("dialog-body");
const dialogClose = document.getElementById("dialog-close");

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderProjects(filter = "all") {
  const list = PROJECTS.filter((p) => filter === "all" || p.visibility === filter);
  grid.innerHTML = list
    .map((p) => {
      const badgeClass = p.visibility === "public" ? "badge-public" : "badge-private";
      const tags = p.tags.map((t) => `<li>${escapeHtml(t)}</li>`).join("");
      const action =
        p.visibility === "public"
          ? `<a class="text-link" href="${p.repoUrl}" target="_blank" rel="noopener">Ver repositório no GitHub</a>`
          : `<button class="text-link" type="button" data-open-case="${p.id}">Ler case study</button>
             <a class="text-link" href="${p.caseUrl}" target="_blank" rel="noopener">Abrir no GitHub</a>`;

      return `
        <article class="project-card">
          <div class="project-top">
            <h3>${escapeHtml(p.title)}</h3>
            <span class="badge ${badgeClass}">${escapeHtml(p.label)}</span>
          </div>
          <p class="project-desc">${escapeHtml(p.description)}</p>
          <ul class="tag-list">${tags}</ul>
          <div class="project-actions">${action}</div>
        </article>
      `;
    })
    .join("");
}

function openCaseStudy(id) {
  const p = PROJECTS.find((item) => item.id === id && item.caseStudy);
  if (!p) return;

  dialogTitle.textContent = p.title;
  dialogBadge.textContent = p.label;
  const flowHtml = p.caseStudy.flow
    .map((node, i) =>
      i === p.caseStudy.flow.length - 1
        ? `<span class="arch-node">${escapeHtml(node)}</span>`
        : `<span class="arch-node">${escapeHtml(node)}</span><span class="arch-arrow" aria-hidden="true">&#8594;</span>`
    )
    .join("");
  const decisionsHtml = p.caseStudy.decisions.map((d) => `<li>${escapeHtml(d)}</li>`).join("");

  dialogBody.innerHTML = `
    <div>
      <h4>Problema</h4>
      <p>${escapeHtml(p.caseStudy.problem)}</p>
    </div>
    <div>
      <h4>Fluxo de arquitetura</h4>
      <div class="arch-diagram" aria-label="Diagrama simplificado">${flowHtml}</div>
    </div>
    <div>
      <h4>Decisões técnicas</h4>
      <ul>${decisionsHtml}</ul>
    </div>
    <div>
      <a class="btn btn-primary" href="${p.caseUrl}" target="_blank" rel="noopener">Ver documentação completa no GitHub</a>
    </div>
  `;
  dialog.showModal();
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("is-active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-selected", "true");
    renderProjects(btn.dataset.filter);
  });
});

grid.addEventListener("click", (ev) => {
  const trigger = ev.target.closest("[data-open-case]");
  if (trigger) {
    openCaseStudy(trigger.dataset.openCase);
  }
});

dialogClose.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (ev) => {
  const rect = dialog.getBoundingClientRect();
  const outside =
    ev.clientX < rect.left ||
    ev.clientX > rect.right ||
    ev.clientY < rect.top ||
    ev.clientY > rect.bottom;
  if (outside) dialog.close();
});

renderProjects("all");
