<script lang="ts">
  import { fade } from "svelte/transition";
  import { toast } from "$lib/stores/toast";
  import { experiences } from "$lib/stores/experiences";
  import { projects } from "$lib/stores/projects";
  import { reveal } from "$lib/reveal";
  import Icon from "@iconify/svelte";
  import emailjs from "@emailjs/browser";

  const title = "Aderibigbe Michael O. | Frontend Developer";
  const description =
    "Frontend developer in Lagos building fast, accessible web apps with Vue, React and Next.js.";

  // Absolute in production builds so link previews work (see vite.config.ts).
  const siteUrl = __SITE_URL__;
  const ogImage = `${siteUrl}/ogImage.png`;

  const resumeLink =
    import.meta.env.VITE_RESUME_LINK ||
    "https://drive.google.com/file/d/1XaL4hxL3Z7qs8Jh19suXbu1cNaVCNVDZ/view?usp=sharing";

  const socials = [
    { label: "github", path: "https://github.com/moloruntomiwa31" },
    { label: "linkedin", path: "https://www.linkedin.com/in/aderibigbe-michael-2b2a7823a/" },
    { label: "x / twitter", path: "https://x.com/_tomthegrapher" },
    { label: "tiktok", path: "https://www.tiktok.com/@luv_oloruntomiwa" },
    { label: "whatsapp", path: "https://wa.me/message/6CDKR64EPE7MH1" },
  ];

  const stack = [
    { label: "frameworks", items: ["Vue.js", "Nuxt.js", "React.js", "Next.js", "React Native", "Node.js", "Express.js"] },
    { label: "languages", items: ["TypeScript", "JavaScript", "Python", "HTML", "CSS", "SCSS"] },
    { label: "tools", items: ["Tailwind", "shadcn/ui", "Pinia", "PostgreSQL", "Firebase", "Git", "Vercel", "Gemini"] },
  ];

  const education = [
    { date: ["Nov 2021 -", "Aug 2026"], degree: "B.Sc. Pure Mathematics", school: "University of Lagos" },
  ];

  const email = "moloruntomiwa31@gmail.com";

  const teaching = [
    { role: "Online Maths Tutor", org: "Mathbridge Academy", url: "https://www.mathbridgeacademy.org" },
  ];

  const volunteering = [
    { date: ["2025 -", "2026"], role: "Academic Team", org: "NAMSSN, University of Lagos" },
    { date: ["2024 -", "2025"], role: "Media Team", org: "NAMSSN, University of Lagos" },
  ];

  const hackathons = [
    {
      year: "2026",
      event: "Cavista Hackathon",
      award: "Tech Visionary Award · team BugBusters",
      project: "Sentinel",
      url: "https://github.com/moloruntomiwa31/sentinel-frontend",
      summary:
        "AI hospital management platform, recognised for innovation and impact. Real-time patient monitoring with deterioration alerts and a live ward-capacity dashboard for staff.",
    },
    {
      year: "2024",
      event: "Fusion Tech Fest",
      host: "hosted by GenZ Techies",
      award: "2nd place · team BugBusters",
      project: "MobiMaternity",
      url: "https://github.com/moloruntomiwa31/mobi-maternity-frontend",
      summary:
        "mHealth platform to reduce maternal mortality in Nigeria, with AI risk assessment for pregnant women and telemedicine consultations.",
    },
  ];

  // "May 2024 - Present" -> ["May 2024 -", "Present"]
  const splitDate = (date: string) => {
    const [start, end] = date.split(" - ");
    return end ? [`${start} -`, end] : [start, ""];
  };
  // "Frontend Developer, Stranerd" -> { role, company }
  const splitTitle = (t: string) => {
    const i = t.indexOf(", ");
    return i === -1 ? { role: t, company: "" } : { role: t.slice(0, i), company: t.slice(i + 2) };
  };

  // Contact form
  let emailInput = "";
  let fullNameInput = "";
  let messageInput = "";
  let sendingMail = false;
  let errors = { fullName: "", email: "", message: "" };

  const validateFullName = (name: string) => {
    errors.fullName = name.trim().length < 8 ? "Full name must be at least 8 characters" : "";
    return !errors.fullName;
  };
  const validateEmail = (email: string) => {
    errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Please enter a valid email address";
    return !errors.email;
  };
  const validateMessage = (message: string) => {
    errors.message = message.trim().length < 10 ? "Message must be at least 10 characters" : "";
    return !errors.message;
  };

  const sendEmail = async (e: Event) => {
    const ok = [
      validateFullName(fullNameInput),
      validateEmail(emailInput),
      validateMessage(messageInput),
    ].every(Boolean);
    if (!ok) return;

    sendingMail = true;
    try {
      const response = await emailjs.sendForm(
        import.meta.env.VITE_EMAIL_SERVICE_ID,
        import.meta.env.VITE_EMAIL_TEMPLATE_ID,
        e.target as HTMLFormElement,
        { publicKey: import.meta.env.VITE_EMAIL_PUBLIC_KEY }
      );
      if (response.status === 200 || response.text === "OK") {
        toast.set({ type: "success", message: "Message sent. I'll get back to you soon." });
        fullNameInput = emailInput = messageInput = "";
      }
    } catch {
      toast.set({ type: "error", message: "Failed to send. Please try again." });
    } finally {
      sendingMail = false;
    }
  };
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta property="og:type" content="website" />
  {#if siteUrl}<meta property="og:url" content={siteUrl} />{/if}
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={ogImage} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={ogImage} />
</svelte:head>

<!-- ========== HERO + ABOUT + EXPERIENCE ========== -->
<section id="about" class="pt-24 md:pt-32 grid lg:grid-cols-12 gap-x-10 gap-y-14 md:gap-y-16">
  <!-- Left: statement, portrait, bio -->
  <div class="lg:col-span-7 space-y-12 md:space-y-24">
    <div class="space-y-6 md:space-y-8">
      <p class="meta inline-flex items-center gap-2 text-neutral-300" use:reveal>
        <span class="status-dot" aria-hidden="true"></span>
        Open to frontend &amp; mobile roles · Remote or Lagos
      </p>
    <h1 class="display text-[2.6rem] sm:text-[3.4rem] xl:text-[4.2rem] max-w-[13ch]" use:reveal>
      I build interfaces that load fast, feel <span class="mark">calm</span>, and get the <span class="mark">details</span> right.
    </h1>
    </div>

    <!-- Phones: photo floats left and the bio wraps around it. sm and up: two columns. -->
    <div class="flow-root sm:grid sm:grid-cols-[minmax(0,240px)_1fr] sm:gap-8 sm:items-start">
      <div class="float-left mr-4 mb-2 mt-1 w-28 sm:float-none sm:m-0 sm:w-auto overflow-hidden aspect-square bg-neutral-900" use:reveal={0.1}>
        <img
          src="/oloruntomiwa-headshot.jpeg"
          alt="Portrait of Aderibigbe Michael"
          class="w-full h-full object-cover object-top"
        />
      </div>
      <div class="body-copy space-y-3 max-w-[46ch]" use:reveal={0.2}>
        <p>
          I'm <strong class="mark-sm">Aderibigbe Michael</strong>, a frontend developer in Lagos
          working mostly with Vue.js and React. I studied Pure Mathematics at the University of Lagos.
        </p>
        <p>
          I'm at Stranerd, an edutech startup, building components and integrations. I'm learning
          <span class="mark-sm">React Native</span> and machine learning.
        </p>
        <p>
          Outside work:
          <a href="https://www.youtube.com/@vybnhq" target="_blank" rel="noopener noreferrer" class="text-link">content creation</a>,
          <a href="https://tomthegrapher.vercel.app/" target="_blank" rel="noopener noreferrer" class="text-link">photography</a>
          and teaching.
        </p>
      </div>
    </div>

    <!-- Stack -->
    <div use:reveal>
      <h2 class="label mb-2">stack</h2>
      {#each stack as group, g}
        <div class="stack-row">
          <p class="meta pt-2">
            <span class="text-neutral-600">0{g + 1}</span><br />{group.label}
          </p>
          <ul class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            {#each group.items as item, i}
              <li class="flex items-baseline gap-3">
                <span class="stack-item">{item}</span>
                {#if i < group.items.length - 1}<span class="text-neutral-700" aria-hidden="true">/</span>{/if}
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>

    <!-- Hackathons -->
    <div id="hackathons" class="scroll-mt-24">
      <h2 class="label mb-2" use:reveal>hackathons</h2>
      {#each hackathons as h, i}
        <article class="stack-row" use:reveal={i * 0.06}>
          <p class="meta pt-1">
            <span class="text-neutral-600">{h.year}</span><br />{h.event}{#if h.host}<br /><span class="normal-case text-neutral-500">{h.host}</span>{/if}
          </p>
          <div class="space-y-1.5">
            <p class="inline-flex items-center gap-1.5 meta text-[#d9f99d]">
              <Icon icon="tabler:trophy" width="13" height="13" />{h.award}
            </p>
            <h3 class="stack-item !text-[1.2rem] sm:!text-[1.3rem]">
              {#if h.url}
                <a href={h.url} target="_blank" rel="noopener noreferrer" class="group inline-flex items-center gap-1">
                  <span class="u-link">{h.project}</span>
                  <Icon icon="tabler:arrow-up-right" width="16" height="16" />
                </a>
              {:else}
                {h.project}
              {/if}
            </h3>
            <p class="body-copy text-neutral-400 max-w-[52ch]">{h.summary}</p>
          </div>
        </article>
      {/each}
    </div>
  </div>

  <!-- Right: experience timeline -->
  <aside class="lg:col-span-5 lg:pl-6 xl:pl-16">
    <h2 class="label mb-8" use:reveal>education</h2>
    <ol class="space-y-9 mb-12 md:mb-16">
      {#each education as edu}
        <li class="grid grid-cols-[84px_1fr] sm:grid-cols-[96px_1fr] gap-3 sm:gap-4" use:reveal>
          <p class="meta pt-0.5">{edu.date[0]}<br />{edu.date[1]}</p>
          <div>
            <p class="font-semibold text-[0.95rem] leading-tight">{edu.degree}</p>
            <p class="text-[0.9rem] text-neutral-300 leading-snug">{edu.school}</p>
          </div>
        </li>
      {/each}
    </ol>

    <h2 id="experience" class="label mb-8 scroll-mt-24" use:reveal>experience</h2>
    <ol class="space-y-9">
      {#each $experiences as exp, i}
        {@const d = splitDate(exp.date)}
        {@const t = splitTitle(exp.title)}
        <li class="grid grid-cols-[84px_1fr] sm:grid-cols-[96px_1fr] gap-3 sm:gap-4" use:reveal={i * 0.06}>
          <p class="meta pt-0.5">{d[0]}<br />{d[1]}</p>
          <div>
            <a href={exp.path} target="_blank" rel="noopener noreferrer" class="group inline-flex items-start gap-1">
              <span class="font-semibold text-[0.95rem] leading-tight u-link">{t.role}</span>
              <Icon icon="tabler:arrow-up-right" width="14" height="14" class="mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <p class="text-[0.9rem] text-neutral-300 leading-snug">{t.company}</p>
            <p class="text-[0.85rem] text-neutral-400 leading-snug mt-1.5 max-w-[42ch]">{exp.description}</p>
            <p class="text-[0.72rem] text-neutral-500 mt-1.5">
              {exp.badges.map((b) => b.skillName).join(" · ")}
            </p>
          </div>
        </li>
      {/each}
    </ol>

    <h2 class="label mb-8 mt-12 md:mt-16" use:reveal>teaching</h2>
    <ol class="space-y-9">
      {#each teaching as t}
        <li class="grid grid-cols-[84px_1fr] sm:grid-cols-[96px_1fr] gap-3 sm:gap-4" use:reveal>
          <p class="meta pt-0.5">Online</p>
          <div>
            <a href={t.url} target="_blank" rel="noopener noreferrer" class="group inline-flex items-start gap-1">
              <span class="font-semibold text-[0.95rem] leading-tight u-link">{t.role}</span>
              <Icon icon="tabler:arrow-up-right" width="14" height="14" class="mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <p class="text-[0.9rem] text-neutral-300 leading-snug">{t.org}</p>
          </div>
        </li>
      {/each}
    </ol>

    <h2 class="label mb-8 mt-12 md:mt-16" use:reveal>volunteering</h2>
    <ol class="space-y-9">
      {#each volunteering as v}
        <li class="grid grid-cols-[84px_1fr] sm:grid-cols-[96px_1fr] gap-3 sm:gap-4" use:reveal>
          <p class="meta pt-0.5">{v.date[0]}<br />{v.date[1]}</p>
          <div>
            <p class="font-semibold text-[0.95rem] leading-tight">{v.role}</p>
            <p class="text-[0.9rem] text-neutral-300 leading-snug">{v.org}</p>
          </div>
        </li>
      {/each}
    </ol>

    <a href={resumeLink} target="_blank" rel="noopener noreferrer" class="label u-link inline-flex items-center gap-1 mt-12">
      full résumé <Icon icon="tabler:arrow-up-right" width="15" height="15" />
    </a>
  </aside>
</section>

<!-- ========== PROJECTS ========== -->
<section id="projects" class="pt-20 md:pt-44 scroll-mt-16">
  <div class="flex items-end justify-between mb-10 border-b border-neutral-700 pb-3" use:reveal>
    <h2 class="label">selected projects</h2>
    <span class="meta">{String($projects.length).padStart(2, "0")}</span>
  </div>

  <ul class="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
    {#each $projects as project, i}
      <li use:reveal={(i % 3) * 0.08}>
        <a href={project.urlPath} target="_blank" rel="noopener noreferrer" class="group block">
          <div class="overflow-hidden bg-neutral-900 aspect-[16/10]">
            <img
              src={project.imagePath}
              alt={project.title}
              loading="lazy"
              class="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-all duration-700 ease-out"
            />
          </div>
          <div class="grid grid-cols-[28px_1fr] sm:grid-cols-[40px_1fr] gap-2 sm:gap-3 mt-4">
            <span class="meta pt-1">{String(i + 1).padStart(2, "0")}</span>
            <div class="space-y-1.5">
              <h3 class="font-semibold text-[0.98rem] leading-tight flex items-start gap-1">
                <span class="u-link">{project.title}</span>
                <Icon icon="tabler:arrow-up-right" width="16" height="16" class="mt-0.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </h3>
              <p class="body-copy text-neutral-400 max-w-[52ch]">{project.description}</p>
              <p class="text-[0.72rem] text-neutral-400">
                {project.skillSets.map((s) => s.skillName).join(" · ")}
              </p>
            </div>
          </div>
        </a>
      </li>
    {/each}
  </ul>
</section>

<!-- ========== CONTACT ========== -->
<section id="contact" class="pt-20 md:pt-44 pb-12 grid lg:grid-cols-12 gap-x-10 gap-y-12 md:gap-y-16 scroll-mt-16">
  <div class="lg:col-span-5 space-y-10 md:space-y-12">
    <div use:reveal>
      <h2 class="label mb-4">contact</h2>
      <p class="body-copy max-w-[40ch]">
        Have a project or role in mind? Send a note.
      </p>
      <a href="mailto:{email}" class="stack-item u-link inline-flex items-center gap-2 mt-5 break-all">
        {email} <Icon icon="tabler:arrow-up-right" width="18" height="18" class="shrink-0" />
      </a>
    </div>

    <ul class="space-y-1.5" use:reveal={0.1}>
      {#each socials as s}
        <li>
          <a href={s.path} target="_blank" rel="noopener noreferrer" class="text-[0.95rem] u-link inline-flex items-center gap-1">
            {s.label} <Icon icon="tabler:arrow-up-right" width="14" height="14" />
          </a>
        </li>
      {/each}
    </ul>

    <form class="space-y-6 max-w-md" on:submit|preventDefault={sendEmail} use:reveal={0.15}>
      <div>
        <label for="name" class="meta">full name</label>
        <input id="name" type="text" name="from_name" placeholder="John Doe" class="line-input"
          bind:value={fullNameInput} on:input={() => validateFullName(fullNameInput)} />
        {#if errors.fullName}<p class="text-red-400 text-xs mt-1" transition:fade>{errors.fullName}</p>{/if}
      </div>
      <div>
        <label for="email" class="meta">email</label>
        <input id="email" type="email" name="from_email" placeholder="john@example.com" class="line-input"
          bind:value={emailInput} on:input={() => validateEmail(emailInput)} />
        {#if errors.email}<p class="text-red-400 text-xs mt-1" transition:fade>{errors.email}</p>{/if}
      </div>
      <div>
        <label for="message" class="meta">message</label>
        <textarea id="message" name="message" rows="3" placeholder="Tell me about your project…"
          class="line-input resize-none" data-lenis-prevent
          bind:value={messageInput} on:input={() => validateMessage(messageInput)}></textarea>
        {#if errors.message}<p class="text-red-400 text-xs mt-1" transition:fade>{errors.message}</p>{/if}
      </div>
      <button type="submit" disabled={sendingMail}
        class="inline-flex items-center gap-2 bg-white text-black px-5 py-2.5 text-sm font-medium hover:bg-neutral-300 transition-colors disabled:opacity-50">
        {#if sendingMail}
          <Icon icon="gg:spinner" class="animate-spin" width="16" height="16" /> sending…
        {:else}
          send message <Icon icon="tabler:arrow-right" width="16" height="16" />
        {/if}
      </button>
    </form>
  </div>

  <div class="lg:col-span-7 flex lg:items-end">
    <p class="display text-[2.4rem] sm:text-[3.2rem] xl:text-[4rem] max-w-[16ch]" use:reveal>
      I love <span class="mark">clean type</span>, quiet motion, and details most people never <span class="mark">notice</span>.
    </p>
  </div>
</section>

<footer class="py-8 border-t border-neutral-800 flex flex-wrap justify-between gap-3 meta">
  <span>© {new Date().getFullYear()} Aderibigbe Michael O.</span>
  <span>Built with SvelteKit, Tailwind &amp; Lenis</span>
  <a href="#top" class="u-link inline-flex items-center gap-1 text-neutral-300">back to top <Icon icon="tabler:arrow-up" width="12" height="12" /></a>
</footer>
