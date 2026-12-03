async (page) => {
  const engine = await page.evaluate(() => navigator.userAgent.includes('Chrome') ? 'chromium' : 'webkit');
  const base = 'http://127.0.0.1:8765/output/playwright/review.html';
  const flavors = ['mocha', 'macchiato', 'frappe', 'latte'];
  const results = [];
  const failures = [];
  const cases = [];
  for (const fork of ['vanilla', 'glitch']) {
    for (const flavor of flavors) {
      for (const layout of ['single', 'multi']) cases.push({ fork, flavor, layout, mode: 'fixed', side: 'left' });
      for (const mode of ['uso', 'cascadea']) {
        for (const side of ['left', 'right']) cases.push({ fork, flavor, layout: 'multi', mode, side });
      }
    }
  }
  for (const item of cases) {
    await page.setViewportSize({ width: 1000, height: 900 });
    await page.goto(base + '?' + new URLSearchParams(item));
    await page.evaluate(() => window.fixtureReady);
    const result = await page.evaluate(({ item }) => {
      const fail = [];
      const check = (condition, message) => { if (!condition) fail.push(message); };
      const root = document.documentElement;
      const shell = document.getElementById('shell');
      const nav = document.getElementById('navigation');
      const column = document.querySelector('[data-column-root]');
      const resolve = (variable, property = 'color') => {
        const probe = document.createElement('span');
        probe.style[property] = `var(${variable})`;
        document.body.append(probe);
        const value = getComputedStyle(probe)[property];
        probe.remove();
        return value;
      };
      const baseColor = resolve('--cpBase');
      const textColor = resolve('--cpText');
      const brandColor = resolve('--catppuccin-accent-button-fill', 'backgroundColor');
      const luminance = color => {
        const context = document.createElement('canvas').getContext('2d');
        context.fillStyle = color;
        context.fillRect(0, 0, 1, 1);
        const channels = [...context.getImageData(0, 0, 1, 1).data].slice(0, 3).map(value => {
          value /= 255;
          return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
        });
        return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
      };
      const backgroundLuminance = luminance(baseColor);
      for (const token of ['--color-text-primary', '--color-text-secondary', '--color-text-tertiary', '--color-text-brand', '--color-text-warning', '--color-text-success', '--color-text-error']) {
        const values = [luminance(resolve(token)), backgroundLuminance].sort((a, b) => a - b);
        const ratio = (values[1] + 0.05) / (values[0] + 0.05);
        check(ratio >= 4.5, `${token} text contrast ${ratio.toFixed(2)} is below 4.5`);
      }
      for (const scheme of ['light', 'dark']) {
        for (const color of ['indigo', 'lime', 'pink', 'orange', 'cyan']) {
          root.dataset.colorScheme = scheme;
          root.dataset.themeColor = color;
          check(resolve('--color-bg-primary', 'backgroundColor') === baseColor, `native ${scheme}/${color} leaked background`);
          check(resolve('--color-text-primary') === textColor, `native ${scheme}/${color} leaked text`);
          check(resolve('--color-bg-brand-base', 'backgroundColor') === brandColor, `native ${scheme}/${color} leaked accent`);
        }
      }
      check(getComputedStyle(root).colorScheme === (item.flavor === 'latte' ? 'light' : 'dark'), 'incorrect flavor color-scheme');
      root.dataset.contrast = 'high';
      check(resolve('--color-text-tertiary') === textColor, 'high-contrast preference lost');
      root.dataset.contrast = 'default';
      for (const header of document.querySelectorAll('._comp_column_header__layout')) {
        const title = header.querySelector('h1');
        const hbox = header.getBoundingClientRect();
        const tbox = title.getBoundingClientRect();
        const style = getComputedStyle(title);
        const textStart = tbox.left - hbox.left + parseFloat(style.paddingLeft);
        check(textStart >= 16, `header title ${title.textContent} touches the left edge (${textStart}px)`);
        check(tbox.right <= hbox.right, 'header title exceeds header bounds');
        const buttons = header.querySelector('._comp_column_header__rightButtons');
        if (buttons) {
          const box = buttons.getBoundingClientRect();
          check(tbox.right <= box.left + 1, 'header title overlaps menu controls');
          check(hbox.right - box.right >= 8, 'header menu touches the right edge');
        }
        if (title.textContent.startsWith('#cybersec')) {
          check(title.scrollWidth > title.clientWidth, 'long hashtag title does not truncate');
          check(style.textOverflow === 'ellipsis', 'long hashtag title lost ellipsis');
        }
      }
      const gallery = document.querySelector('._comp_status__mainWrapper .media-gallery');
      if (gallery) {
        const mediaBox = gallery.getBoundingClientRect();
        const parent = gallery.parentElement.getBoundingClientRect();
        check(Math.abs(mediaBox.left - parent.left) < 1, 'legacy media gutter remains');
        check(Math.abs(mediaBox.width - parent.width) < 1, 'media does not fill its native wrapper');
      }
      const conversation = document.querySelector('._feat_direct_timeline__conversation');
      if (conversation) {
        check(getComputedStyle(conversation, '::before').display === 'none', 'message background pattern remains');
        for (const path of conversation.querySelectorAll('button svg path')) {
          check(getComputedStyle(path).display !== 'none', 'message action SVG path is hidden');
          check(path.getBoundingClientRect().width > 0, 'message action icon has no visible geometry');
        }
      }
      if (item.layout === 'multi') {
        const width = item.mode === 'fixed' ? 350 : item.side === 'left' ? 300 : 420;
        check(Math.abs(column.getBoundingClientRect().width - width) < 1, `column width ${column.getBoundingClientRect().width} != ${width}`);
        check(shell.scrollWidth > shell.clientWidth, 'advanced view cannot scroll horizontally');
        check(['auto', 'scroll'].includes(getComputedStyle(shell).overflowX), 'column scroller overflow disabled');
        check(nav.getBoundingClientRect().right <= column.getBoundingClientRect().left + 1, 'collapsed sidebar overlaps first column');
        shell.scrollLeft = 120;
        check(shell.scrollLeft > 0, 'column scroller does not move');
        check(Math.abs(nav.getBoundingClientRect().left) < 1, 'sidebar moved with scroller');
        shell.scrollLeft = 0;
        shell.dataset.collapsed = 'false';
        check(nav.getBoundingClientRect().right <= column.getBoundingClientRect().left + 1, 'expanded sidebar overlaps first column');
        check(Math.abs(nav.getBoundingClientRect().width - 265) < 1, 'expanded navigation width incorrect');
      } else {
        check(document.documentElement.scrollWidth <= innerWidth, 'single view has horizontal page overflow');
      }
      const composer = document.getElementById('composer');
      composer.hidden = false;
      const expected = item.mode === 'fixed' ? 380 : item.side === 'left' ? 320 : 460;
      const box = composer.getBoundingClientRect();
      check(Math.abs(box.width - expected) < 1, `composer width ${box.width} != ${expected}`);
      check(box.left >= 0 && box.right <= innerWidth && box.bottom <= innerHeight + 1, 'desktop composer outside viewport');
      check(item.side === 'left' ? Math.abs(box.left - 16) < 1 : Math.abs(innerWidth - box.right - 16) < 1, 'composer side preference ignored');
      const form = composer.querySelector('form');
      const textarea = composer.querySelector('textarea');
      const wrapper = composer.querySelector('._feat_compose__textareaWrapper');
      const requestedHeight = item.mode === 'fixed' ? 270 : item.side === 'left' ? 540 : 1000;
      const minimumHeight = item.layout === 'multi' ? Math.min(requestedHeight, innerHeight - 32) : 270;
      check(form.getBoundingClientRect().height >= minimumHeight - 1, 'advanced composer height setting ignored');
      check(box.top >= 15 && box.height <= innerHeight - 32 + 1, 'composer height exceeds available window');
      if (item.layout === 'multi' && item.mode !== 'fixed') {
        const tallWritingArea = textarea.getBoundingClientRect().height;
        root.style.setProperty('--catppuccin-compose-height', '270px');
        const compactWritingArea = textarea.getBoundingClientRect().height;
        check(tallWritingArea > compactWritingArea + 100, 'extra composer height does not reach the writing area');
        root.style.removeProperty('--catppuccin-compose-height');
      }
      if (item.layout === 'single') {
        const regularHeight = form.getBoundingClientRect().height;
        root.style.setProperty('--catppuccin-compose-height', '1000px');
        check(Math.abs(form.getBoundingClientRect().height - regularHeight) < 1, 'advanced height setting changes regular view');
        root.style.removeProperty('--catppuccin-compose-height');
      }
      // Mastodon's textarea auto-resizes as posts grow; simulate its large
      // inline height to check the native scroll area and persistent footer.
      textarea.style.height = '1600px';
      const footer = composer.querySelector('footer').getBoundingClientRect();
      const bounds = form.getBoundingClientRect();
      check(footer.top >= bounds.top && footer.bottom <= bounds.bottom, 'long post hides composer footer');
      check(bounds.top >= 15 && bounds.bottom <= innerHeight - 15, 'long post pushes composer outside the window');
      check(wrapper.scrollHeight > wrapper.clientHeight, 'long composer content cannot scroll');
      wrapper.scrollTop = 100;
      check(wrapper.scrollTop > 0, 'composer content scroller does not move');
      textarea.style.removeProperty('height');
      wrapper.scrollTop = 0;
      const button = composer.querySelector('button[type=submit]');
      check(getComputedStyle(button).backgroundColor === brandColor, 'new composer button accent missing');
      composer.querySelector('textarea').focus();
      check(getComputedStyle(composer.querySelector('textarea')).outlineStyle !== 'none', 'composer keyboard focus has no outline');
      const details = document.querySelector('details');
      details.open = true;
      check(details.getBoundingClientRect().width <= column.getBoundingClientRect().width, 'content warning exceeds column');
      composer.hidden = true;
      return { ...item, failures: fail };
    }, { item });
    results.push(result);
    failures.push(...result.failures.map(message => ({ ...item, message })));
    // Check the native fullscreen composer and single view at a narrow width.
    if (item.layout === 'single' || (item.flavor === 'mocha' && item.mode !== 'fixed')) {
      for (const width of [390, 758, 759, 760]) {
        await page.setViewportSize({ width, height: 844 });
        await page.waitForFunction(() => document.getElementById('composer').dataset.fullscreen === String(innerWidth < 759 || innerHeight < 500));
        const mobile = await page.evaluate(() => {
          const c = document.getElementById('composer');
          c.hidden = false;
          const rect = c.getBoundingClientRect();
          const f = c.querySelector('form');
          const initialHeight = f.getBoundingClientRect().height;
          document.documentElement.style.setProperty('--catppuccin-compose-height', '1000px');
          const configuredHeight = f.getBoundingClientRect().height;
          document.documentElement.style.removeProperty('--catppuccin-compose-height');
          return { fullscreen: c.dataset.fullscreen, left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom, width: innerWidth, pageOverflow: document.documentElement.scrollWidth > innerWidth, initialHeight, configuredHeight };
        });
        if (mobile.fullscreen !== String(width < 759) || mobile.left < -1 || mobile.right > width + 1 || (item.layout === 'single' && mobile.pageOverflow)) {
          failures.push({ ...item, width, message: 'mobile viewport/fullscreen handling failed', mobile });
        }
        if (mobile.fullscreen === 'true' && (Math.abs(mobile.initialHeight - mobile.configuredHeight) > 1 || mobile.top < -1 || mobile.bottom > 845)) {
          failures.push({ ...item, width, message: 'height setting affects native fullscreen composer', mobile });
        }
      }
    }
  }
  await page.setViewportSize({ width: 1000, height: 480 });
  await page.waitForFunction(() => document.getElementById('composer').dataset.fullscreen === 'true');
  const shortViewport = await page.evaluate(() => {
    const composer = document.getElementById('composer');
    composer.hidden = false;
    const box = composer.getBoundingClientRect();
    return box.left >= 0 && box.right <= innerWidth && box.bottom <= innerHeight + 1;
  });
  if (!shortViewport) failures.push({ message: 'short viewport composer exceeds bounds' });
  await page.goto(base + '?fork=glitch&layout=multi&mode=cascadea&flavor=mocha&side=right');
  await page.evaluate(() => window.fixtureReady);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.locator('#open-compose').click();
  await page.screenshot({ path: `output/playwright/${engine}-glitch-5-advanced-mocha-composer.png`, scale: 'css', animations: 'disabled' });
  await page.locator('#minimize').click();
  const minimized = await page.locator('#minimized').boundingBox();
  if (!minimized || Math.abs(1440 - minimized.x - minimized.width - 16) > 1) failures.push({ message: 'minimized composer ignored right placement' });
  await page.locator('#minimized button').click();
  if (!await page.locator('#composer').isVisible()) failures.push({ message: 'minimized composer did not expand' });
  await page.goto(base + '?fork=vanilla&layout=multi&mode=uso&flavor=latte&side=left');
  await page.evaluate(() => window.fixtureReady);
  await page.screenshot({ path: `output/playwright/${engine}-mastodon-5-advanced-latte.png`, scale: 'css', animations: 'disabled' });
  await page.goto(base + '?fork=glitch&layout=single&flavor=latte');
  await page.evaluate(() => window.fixtureReady);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: `output/playwright/${engine}-glitch-5-single-latte-mobile.png`, scale: 'css', animations: 'disabled' });
  if (failures.length) throw new Error(JSON.stringify({ cases: results.length, failures }, null, 2));
  return { engine, cases: results.length, failures: 0, checked: ['native theme variants', 'high contrast', 'column width', 'horizontal scrolling', 'collapsed/expanded navigation', 'header gutters and menu spacing', 'long hashtag truncation', 'media alignment', 'Messages background and SVG icons', 'composer width, height and side', 'writing area growth', 'long-post scrolling and footer visibility', 'keyboard focus', 'content warnings', 'responsive boundaries', 'mobile fullscreen', 'short viewport', 'minimize/expand'] };
}
