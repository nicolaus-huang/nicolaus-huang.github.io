// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-recruiting-building-the-future-of-mathematical-education-with-ai",
        
          title: "Recruiting: Building the Future of Mathematical Education with AI",
        
        description: "Join us in transforming Easymath-wiki into an agent-based mathematical knowledge system that bridges theory and AI applications.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/recruiting-easymath-wiki/";
          
        },
      },{id: "post-hiring-building-the-ultimate-multimodal-data-diagnostic-tool",
        
          title: "Hiring: Building the Ultimate Multimodal Data Diagnostic Tool",
        
        description: "We are looking for research interns to build a powerful multimodal semantic retrieval system at Alibaba Qwen.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/hiring-multimodal-data-diagnostic-tool/";
          
        },
      },{id: "post-hiring-digital-avatar-interns-building-the-future-of-personal-ai-assistants",
        
          title: "Hiring: Digital Avatar Interns - Building the Future of Personal AI Assistants",
        
        description: "Join us in bringing Live Avatar to Qwen App and revolutionizing how people interact with AI and present themselves online.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/hiring-digital-avatar-interns/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-i-am-currently-recruiting-research-interns-to-work-on-cutting-edge-projects-in-diffusion-models-multimodal-learning-and-aigc-read-more-details-contact-zhengjie-hsj-alibaba-inc-com",
          title: 'I am currently recruiting research interns to work on cutting-edge projects in diffusion...',
          description: "",
          section: "News",},{id: "projects-easymath-wiki",
          title: 'Easymath-wiki',
          description: "A mathematics encyclopedia built and maintained by undergraduate mathematics students, embracing the Agent era",
          section: "Projects",handler: () => {
              window.location.href = "/projects/easymath-wiki/";
            },},{id: "projects-live-avatar",
          title: 'Live Avatar',
          description: "Real-time streaming avatar generation with infinite-length interactive video",
          section: "Projects",handler: () => {
              window.location.href = "/projects/liveavatar/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6E%69%63%6F%6C%61%75%73.%68%75%61%6E%67@%6F%75%74%6C%6F%6F%6B.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/nicolaus-huang", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/nicolaus-huang", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=HmqYYosAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
