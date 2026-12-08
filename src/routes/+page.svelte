<script lang="ts">
  import { fade } from "svelte/transition";
  import { toast } from "$lib/stores/toast";
  import { experiences } from "$lib/stores/experiences";
  import { projects } from "$lib/stores/projects";
  import { reveal } from "$lib/reveal";
  import Icon from "@iconify/svelte";
  import emailjs from "@emailjs/browser";
  import ogImage from "../../static/ogImage.png";

  const title = "Aderibigbe Michael O. | Frontend Developer";
  const description =
    "Frontend Developer specializing in Vue.js, React.js, and Next.js, with a growing interest in machine learning and AI. Building high-performance, accessible web experiences with 3+ years of hands-on experience.";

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
    { date: ["Nov 2021 -", "Aug 2026"], degree: "B.Sc. Mathematics", school: "University of Lagos" },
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
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={ogImage} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={ogImage} />
</svelte:head>

<!-- ========== HERO + ABOUT + EXPERIENCE ========== -->
<section id="about" class="pt-28 md:pt-32 grid lg:grid-cols-12 gap-x-10 gap-y-16">
  <!-- Left: statement, portrait, bio -->
  <div class="lg:col-span-7 space-y-16 md:space-y-24">
    <h1 class="display text-[2.6rem] sm:text-[3.4rem] xl:text-[4.2rem] max-w-[13ch]" use:reveal>
      I build interfaces that load fast, feel <span class="serif">calm</span>, and get the <span class="serif">details</span> right.
    </h1>

    <div class="grid sm:grid-cols-[minmax(0,240px)_1fr] gap-6 sm:gap-8 items-start">
      <div class="overflow-hidden aspect-square bg-neutral-900" use:reveal={0.1}>
        <img
          src="/oloruntomiwa-headshot.jpeg"
          alt="Portrait of Aderibigbe Michael"
          class="w-full h-full object-cover object-top"
        />
      </div>
      <div class="body-copy space-y-3 max-w-[46ch]" use:reveal={0.2}>
        <p>
          I'm <strong class="font-semibold">Aderibigbe Michael</strong>, a frontend developer from Lagos,
          Nigeria, building for the web mostly with Vue.js and React, and comfortable jumping between
          whatever the project needs. I studied Mathematics at the University of Lagos, which still
          shapes how I break problems down.
        </p>
        <p>
          Right now I'm at Stranerd, an edutech startup, where I work on web components, performance,
          and API integrations. I also have a growing interest in machine learning and AI, and how
          intelligent models can sit quietly inside intuitive interfaces.
        </p>
        <p>
          Lately I've started learning <span class="text-white font-medium">React Native</span>, taking
          what I know from the web into mobile development.
        </p>
        <p>
          Outside work I make content on TikTok, shoot photography, and get lost in UI details most
          people never notice.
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
  </div>

  <!-- Right: experience timeline -->
  <aside class="lg:col-span-5 lg:pl-6 xl:pl-16">
    <h2 class="label mb-8" use:reveal>education</h2>
    <ol class="space-y-9 mb-16">
      {#each education as edu}
        <li class="grid grid-cols-[96px_1fr] gap-4" use:reveal>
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
        <li class="grid grid-cols-[96px_1fr] gap-4" use:reveal={i * 0.06}>
          <p class="meta pt-0.5">{d[0]}<br />{d[1]}</p>
          <div>
            <a href={exp.path} target="_blank" rel="noopener noreferrer" class="group inline-flex items-start gap-1">
              <span class="font-semibold text-[0.95rem] leading-tight u-link">{t.role}</span>
              <Icon icon="tabler:arrow-up-right" width="14" height="14" class="mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <p class="text-[0.9rem] text-neutral-300 leading-snug">{t.company}</p>
            <p class="text-[0.72rem] text-neutral-400 mt-1">
              {exp.badges.map((b) => b.skillName).join(" · ")}
            </p>
          </div>
        </li>
      {/each}
    </ol>

    <a href={resumeLink} target="_blank" rel="noopener noreferrer" class="label u-link inline-flex items-center gap-1 mt-10">
      full résumé <Icon icon="tabler:arrow-up-right" width="15" height="15" />
    </a>
  </aside>
</section>

<!-- ========== PROJECTS ========== -->
<section id="projects" class="pt-32 md:pt-44 scroll-mt-16">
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
          <div class="grid grid-cols-[40px_1fr] gap-3 mt-4">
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
<section id="contact" class="pt-32 md:pt-44 pb-12 grid lg:grid-cols-12 gap-x-10 gap-y-16 scroll-mt-16">
  <div class="lg:col-span-5 space-y-12">
    <div use:reveal>
      <h2 class="label mb-4">contact</h2>
      <p class="body-copy max-w-[40ch]">
        Working on something interesting, have a role you think I'd fit, or just want to talk? Send a
        note and I'll get back to you.
      </p>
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
      I love clean <span class="serif">type</span>, quiet motion, and details most people never <span class="serif">notice</span>.
    </p>
  </div>
</section>

<footer class="py-8 border-t border-neutral-800 flex flex-wrap justify-between gap-3 meta">
  <span>© {new Date().getFullYear()} Aderibigbe Michael O.</span>
  <span>Built with SvelteKit, Tailwind &amp; Lenis</span>
</footer>
