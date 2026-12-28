# Frontend Mentor - Newsletter sign-up form with success message solution

This is a solution to the [Newsletter sign-up form with success message challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

**Note: Delete this note and update the table of contents based on what sections you keep.**

## Overview

### The challenge

Users should be able to:

- Add their email and submit the form
- See a success message with their email after successfully submitting the form
- See form validation messages if:
  - The field is left empty
  - The email address is not formatted correctly
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![screenshot](./Solution-preview.png)

### Links

- Solution URL: [Repository URL](https://github.com/Rodrigo479/newsletter-sign-up-form-with-success-message)
- Live Site URL: [GitHub Page URL]( https://rodrigo479.github.io/newsletter-sign-up-form-with-success-message/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- Vanilla JS

### What I learned

I learned to validate strings with the Regex `test()` JS function. It was difficult to write the regular expression to validate email strings and I had to ask AI tools for help. However, it served as an introduction to Regex and now is a topic I plan to explore further.
Also, now I'm more confident using the Figma design file, although I ended up not using all the spacing variables provided.

### Continued development

My CSS file is still messy. I have seen developers splitting their rules into sections according to fonts, layout, components and so on. Others split their entire CSS file into modules, but I don't know where to start. Which is the most recommended approach to start with?

Regarding the project, I thought that after validating the email, the JS code should redirect the user to another URL, but I found that the success message was on the same HTML file. So, I finally completed the challenge in a more SPA fashion, but made with vanilla JS. Not sure if this was correct.

### Useful resources

- [Regex Learn](https://regexlearn.com/) - This site has a great introduction, playground and exercises for Regex. However, it doesn't dig too much into more complex expressions, so I had to ask for AI help for validating the email.

### AI Collaboration

Gemini helped me create the Regex for validating the email. On the other hand, ChatGPT assisted with some JS bugs and converting px into rem values, as usual.

## Author

- Github - [Rodrigo479](https://github.com/Rodrigo479)
- Frontend Mentor - [@Rodrigo479](https://www.frontendmentor.io/profile/Rodrigo479)
