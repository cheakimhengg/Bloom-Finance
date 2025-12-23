# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]: Join Bloom Finance 🌱
      - generic [ref=e7]: Start your joyful money management journey
    - generic [ref=e9]:
      - generic [ref=e10]:
        - text: Email
        - textbox "Email" [ref=e11]:
          - /placeholder: you@example.com
          - text: test@example.com
      - generic [ref=e12]:
        - text: Password
        - textbox "Password" [ref=e13]:
          - /placeholder: ••••••••
          - text: password123
      - generic [ref=e14]:
        - text: Confirm Password
        - textbox "Confirm Password" [active] [ref=e15]:
          - /placeholder: ••••••••
          - text: different123
      - button "Create Account" [ref=e16] [cursor=pointer]
    - generic [ref=e18]:
      - text: Already have an account?
      - link "Sign in" [ref=e19] [cursor=pointer]:
        - /url: /login
  - region "Notifications (F8)":
    - list
  - button "Open Next.js Dev Tools" [ref=e25] [cursor=pointer]:
    - img [ref=e26]
  - alert [ref=e29]
```