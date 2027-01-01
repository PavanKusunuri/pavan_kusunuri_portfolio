/**
 * The resume lives at /public/Pavan_Kusunuri_Resume.pdf.
 * Buttons should be real <a href download> links. downloadResume() is only
 * for places that need a function, such as the command palette.
 */
export const RESUME_URL = "/Pavan_Kusunuri_Resume.pdf";
export const RESUME_FILENAME = "Pavan_Kusunuri_Resume.pdf";

export const downloadResume = () => {
  const link = document.createElement("a");
  link.href = RESUME_URL;
  link.download = RESUME_FILENAME;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
