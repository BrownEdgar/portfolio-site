// Единственный источник видимых строк интерфейса, не привязанных к конкретному проекту
export const UI_COPY = {
  desktop: {
    heading: 'Desktop',
    wallpaper: {
      eyebrow: 'Portfolio · 2026',
      tagline:
        'Owning products end to end: UI, APIs, data and infrastructure, with AI features on top.',
    },
    window: {
      minimizeLabel: 'Minimize window',
      shadeLabel: 'Shade window',
      closeLabel: 'Close window',
    },
    apps: {
      about: {
        roleLabel: 'Role',
        locationLabel: 'Location',
      },
      experience: {
        periodLabel: 'Period',
      },
      media: {
        tablistLabel: 'Media',
        galleryTab: 'Gallery',
        reelTab: 'Reel',
        prevImageLabel: 'Previous image',
        nextImageLabel: 'Next image',
        prevVideoLabel: 'Previous video',
        nextVideoLabel: 'Next video',
        openCaseStudy: 'Open case study',
        counter: (current: number, total: number) => `${current} / ${total}`,
        caption: (title: string, type: string) => `${title} · ${type}`,
      },
      book: {
        downloadLabel: 'Download resume (PDF)',
        prevLabel: 'Previous page',
        nextLabel: 'Next page',
        counter: (current: number, total: number) => `Page ${current} of ${total}`,
      },
      contact: {
        fromLabel: 'From',
        fromPlaceholder: 'Your name',
        emailLabel: 'Your Email',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'What is this about?',
        messageLabel: 'Message',
        messagePlaceholder: 'Write your message…',
        confirmLabel: 'Type “send” to confirm',
        confirmPlaceholder: 'send',
        submitLabel: 'Send',
        sendingLabel: 'Sending…',
        sentMessage: 'Thanks — your message is on its way. I’ll get back to you soon.',
        errorMessage: 'Something went wrong sending this. Please try again in a moment.',
        misconfiguredMessage: 'The contact form is not configured yet.',
      },
    },
  },
  seo: {
    desktopTitle: (name: string, role: string) => `${name} — ${role}`,
    workTitle: (name: string) => `Selected work | ${name}`,
    workDescription:
      'Case studies of web, mobile and AI products: e-commerce, healthcare, analytics and multi-agent systems.',
    caseStudyTitle: (project: string, name: string) => `${project} — case study | ${name}`,
    notFoundTitle: 'Page not found',
    notFoundDescription: 'This page does not exist.',
  },
  portfolio: {
    heading: 'Portfolio',
    backToDesktop: '↑ Desktop',
    scrollHint: 'Scroll to explore',
    viewSwitcher: {
      label: 'Layout',
      tunnel: 'Tunnel',
      index: 'Index',
    },
  },
  bottomBar: {
    logo: 'Portfolio',
  },
  caseStudy: {
    closeLabel: 'Close case study',
    nextLabel: 'Next:',
    endLabel: 'You’ve reached the end',
    dialogLabel: 'Case study',
    intro: {
      taskLabel: 'Task',
      roleLabel: 'Role',
      teamLabel: 'Team',
      deliverablesLabel: 'Deliverables',
      websiteLabel: 'Website',
    },
  },
  cursor: {
    viewProject: 'View project',
    backToDesktop: 'Back to desktop',
    scrollDown: 'Scroll down',
  },
} as const
