# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]: Welcome Back! 👋
      - generic [ref=e7]: Sign in to continue your financial journey
    - generic [ref=e9]:
      - generic [ref=e10]:
        - text: Email
        - textbox "Email" [ref=e11]:
          - /placeholder: you@example.com
      - generic [ref=e12]:
        - generic [ref=e13]:
          - generic [ref=e14]: Password
          - link "Forgot password?" [ref=e15] [cursor=pointer]:
            - /url: /forgot-password
        - textbox "Password" [ref=e16]:
          - /placeholder: ••••••••
      - button "Sign In" [ref=e17] [cursor=pointer]
    - generic [ref=e19]:
      - text: Don't have an account?
      - link "Sign up" [ref=e20] [cursor=pointer]:
        - /url: /signup
  - region "Notifications (F8)":
    - list
  - button "Open Next.js Dev Tools" [ref=e26] [cursor=pointer]:
    - img [ref=e27]
  - alert [ref=e30]
```