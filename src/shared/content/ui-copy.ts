// Единственный источник видимых строк интерфейса, не привязанных к конкретному проекту
export const UI_COPY = {
  desktop: {
    heading: 'Desktop',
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
      awards: {
        yearHeader: 'Year',
        titleHeader: 'Award',
        projectHeader: 'Project',
      },
      experience: {
        periodLabel: 'Period',
      },
      gallery: {
        prevLabel: 'Previous image',
        nextLabel: 'Next image',
        counter: (current: number, total: number) => `${current} / ${total}`,
      },
      reel: {
        heading: 'Showreel',
      },
      book: {
        prevLabel: 'Previous page',
        nextLabel: 'Next page',
        counter: (current: number, total: number) => `Page ${current} of ${total}`,
      },
      contact: {
        fromLabel: 'From',
        fromPlaceholder: 'Your name',
        emailLabel: 'Email',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'What is this about?',
        messageLabel: 'Message',
        messagePlaceholder: 'Write your message…',
        confirmLabel: 'Type "send" to confirm',
        confirmPlaceholder: 'send',
        submitLabel: 'Send',
        sendingLabel: 'Sending…',
        sentMessage: "Thanks — your message is on its way. I'll get back to you soon.",
        errorMessage: 'Something went wrong sending this. Please try again in a moment.',
        misconfiguredMessage: 'The contact form is not configured yet.',
      },
    },
  },
  portfolio: {
    heading: 'Portfolio',
    backToDesktop: '↑ Desktop',
  },
  bottomBar: {
    logo: 'Portfolio',
  },
  caseStudy: {
    closeLabel: 'Close case study',
    nextLabel: 'Next:',
    endLabel: "You've reached the end",
    dialogLabel: 'Case study',
    intro: {
      taskLabel: 'Task',
      roleLabel: 'Role',
      teamLabel: 'Team',
      deliverablesLabel: 'Deliverables',
    },
    html: {
      quote: {
        text: 'Shipping the new flow felt like finally exhaling after months of holding our breath.',
        author: 'Engineering lead, project partner',
      },
      stats: [
        { label: 'Drop-off reduced', value: '-34%' },
        { label: 'Time to complete', value: '1m 42s' },
        { label: 'Satisfaction after launch', value: '+18 NPS' },
      ],
    },
  },
  cursor: {
    viewProject: 'View project',
    backToDesktop: 'Back to desktop',
    scrollDown: 'Scroll down',
  },
} as const
