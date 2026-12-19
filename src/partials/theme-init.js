(() => {
        let theme;
        try {
          theme = localStorage.getItem("theme");
        } catch {}

        const systemTheme = matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
        document.documentElement.dataset.theme =
          theme === "light" || theme === "dark" ? theme : systemTheme;
      })();
