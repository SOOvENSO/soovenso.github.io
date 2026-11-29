// Load after the project cards and before the GoatCounter counting script.
for (const link of document.querySelectorAll('.cards article a[href]')) {
  const target = new URL(link.href);
  const slug = target.pathname.split('/').filter(Boolean).pop();
  if (slug && /^[a-z0-9-]+$/.test(slug)) {
    link.dataset.goatcounterClick = 'project/' + slug;
  }
}
