# Tuổi Trẻ Training – Landing page

Static website built from the Figma design **Final - Landing page** (`Kot450LKArH4Xc9gKEj68y`, frame **Landing page – Demo 1 (Desktop)**, node `3311:589`).

## Run locally

No build step. Use any static server (needed so local fonts load in Chrome):

```bash
python -m http.server 8080
# open http://localhost:8080
```

## Structure

- `index.html` – all sections: Navigation, Hero, Steps strip, Giới thiệu, Chọn hướng học, Kết quả khóa học, Lộ trình thực chiến, Giảng viên, Một ngày học, Báo giá B2B, Điều kiện & thiết kế riêng, Footer · Form tư vấn.
- `lam-bao-cung-tuoi-tre.html`, `truyen-thong-tuyen-sinh-va-xay-dung-thuong-hieu.html`, `nang-cao-nang-luc-truyen-thong-trong-thoi-dai-ai.html` – course detail pages (Figma frames `3314:341`, `3314:456`, `3314:568`), linked from the "Tìm hiểu" links on the landing page.
- `css/styles.css` – design tokens (colors, gradient, Mulish type scale), desktop layout matching the 1440px frame, responsive breakpoints for tablet/phone.
- `css/course.css` – styles for the course detail pages.
- `cam-nang.html` + `css/brochure.css` + `js/brochure.js` – post-form page that waits, auto-downloads the brochure PDF and links back to the homepage.
- `js/main.js` – course filter chips, auto-playing image slider (inside the Giảng viên section, next to the copy; pauses on hover/focus and respects reduced motion), prefill of the consultation form from course/package links, mobile menu, required-field validation / disabled submit state.
- `assets/img/` – photos/logos downloaded from Figma and compressed (logo trimmed). `slide-1.jpg` … `slide-4.jpg` are the 4 slides of the slider in the Giảng viên section.
- `assets/fonts/` – self-hosted variable fonts (weight 200–1000): **Mulish** for the homepage/landing and brochure page (Figma Demo 2 uses Mulish 400/600/700/800, headings are real ExtraBold 800) and **Nunito** for the 3 course detail pages (their Figma frames `3314:341`, `3314:456`, `3314:568` use Nunito 400/700/800). Latin + Vietnamese subsets.

## Notes

- The Figma `Thông tin cần biết` block (`3311:873`) is hidden in the Demo 1 frame but visible in the updated `Landing page – Demo 2 (Desktop)` frame, so the homepage now includes it (three rows linking to the relevant sections). Homepage copy (hero, steps strip, directions, roadmap, custom program, CTA, footer and form) follows the visible text in that Demo 2 frame; the footer contact email intentionally stays `Tuoitretraining6724@gmail.com` per the site owner's request (Figma mock shows `trungtamdaotao@tuoitre.com.vn`).
- Mobile carousel + pagination dots (from the mobile frames) were replaced by a stacked card layout; the mobile menu is a simple anchor list.
- The consultation form submits via FormSubmit's AJAX endpoint (`https://formsubmit.co/ajax/Tuoitretraining6724@gmail.com`), which forwards each submission as an email. All fields are required and the submit button stays disabled until every field is filled and valid. The browser stays on the site (it never navigates to formsubmit.co); on success JS opens `cam-nang.html`, which shows a short "preparing brochure" progress state, then auto-downloads `assets/brochure/brochure-trung-tam-dao-tao-tuoi-tre.pdf` (compressed from the original 29 MB Canva export to ~2.6 MB) and offers a manual download button as fallback. FormSubmit requires a one-time activation: submit the form once on the live site, then click the "Activate Form" link sent to Tuoitretraining6724@gmail.com. If the request fails, an error message stays on the page with the Gmail fallback.
