const TYPEWRITER_TEXT = [
  { text: 'W-zeke', cls: 'highlight', delay: 0 },
  { text: ' [ Full-stack Engineer | Designer ]', cls: 'tag-line', delay: 400 },
  { text: '', cls: '', delay: 300 },
  { text: '"Forge ahead bravely against all uncertainties."', cls: 'quote-line', delay: 500 },
  { text: '', cls: '', delay: 300 },
  { text: 'Welcome to my personal blog. Feel free to explore!', cls: '', delay: 400 },
];

const COMMANDS = {
  help: {
    desc: '显示可用命令列表',
    action: showHelp,
  },
  whoami: {
    desc: '关于我',
    action: showWhoami,
  },
  about: {
    desc: '跳转到关于我区域',
    action: () => scrollToSection('about'),
  },
  work: {
    desc: '跳转到我的作品区域',
    action: () => scrollToSection('work'),
  },
  blog: {
    desc: '跳转到博客区域',
    action: () => scrollToSection('blog'),
  },
  hobbies: {
    desc: '跳转到兴趣爱好区域',
    action: () => scrollToSection('hobbies'),
  },
  contact: {
    desc: '跳转到联系方式区域',
    action: () => scrollToSection('contact'),
  },
  email: {
    desc: '显示邮箱地址',
    action: showEmail,
  },
  github: {
    desc: '打开 GitHub 主页',
    action: openGithub,
  },
  clear: {
    desc: '清屏',
    action: clearScreen,
  },
  sudo: {
    desc: '你以为你有权限吗？😄',
    action: showSudo,
  },
  neofetch: {
    desc: '系统信息',
    action: showNeofetch,
  },
};

let commandHistory = [];
let historyIndex = -1;

const typewriterOutput = document.getElementById('typewriter-output');
const terminalInput = document.getElementById('terminal-input');
const commandHistoryContainer = document.getElementById('command-history');
const terminalBody = document.getElementById('terminal-body');

async function typeWriter() {
  typewriterOutput.innerHTML = '';
  let cursor = document.createElement('span');
  cursor.className = 'cursor-effect';
  cursor.textContent = '█';
  typewriterOutput.appendChild(cursor);

  for (const item of TYPEWRITER_TEXT) {
    await sleep(item.delay);
    if (item.text === '') {
      typewriterOutput.innerHTML += '<br>';
      continue;
    }
    cursor.remove();
    const span = document.createElement('span');
    if (item.cls) span.className = item.cls;

    for (let i = 0; i < item.text.length; i++) {
      span.textContent += item.text[i];
      await sleep(25 + Math.random() * 30);
    }

    typewriterOutput.appendChild(span);
    typewriterOutput.innerHTML += '<br>';
    typewriterOutput.appendChild(cursor);
  }
  cursor.remove();
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return `正在滚动到 ${id} 区域...`;
  }
  return `[错误] 找不到 ${id} 区域`;
}

function showHelp() {
  let output = '可用命令列表:\n';
  for (const [cmd, info] of Object.entries(COMMANDS)) {
    output += `  ${cmd.padEnd(12)} - ${info.desc}\n`;
  }
  return output.trim();
}

function showWhoami() {
  return [
    'W-zeke',
    '[ Full-stack Engineer | Designer ]',
    '"Forge ahead bravely against all uncertainties."',
  ].join('\n');
}

function showEmail() {
  return '📧 1163656520@qq.com\n   (点击上方 CONTACT 区域可直接发送邮件)';
}

function openGithub() {
  window.open('https://github.com/W-zeke', '_blank', 'noopener');
  return '正在打开 GitHub 主页...';
}

function clearScreen() {
  commandHistoryContainer.innerHTML = '';
  return null;
}

function showSudo() {
  return [
    '░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░',
    '░░░░░▄▄▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▄▄░░░░░',
    '░░░▄▀░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░▀▄░░░',
    '░░▄▀░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░▀▄░░',
    '░▄▀░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░▀▄░',
    '░▀▄░░░░░░░░░░░░░░░░ Permission ░░░░░░▄▀░',
    '░░▀▄░░░░░░░░░░░░░░░░ denied ░░░░░░░░▄▀░░',
    '░░░▀▄░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░▄▀░░░',
    '░░░░░▀▀▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▀▀░░░░░',
  ].join('\n');
}

function showNeofetch() {
  return [
    '            .-/+oossssoo+/-.',
    '        \'+:+syhhhhhhhhhhhhhhys+:\'',
    '      /+shhhhhhhhhhhhhhhhhhhhhhhy/',
    '    :ohhhhhhhhhhhhhhhhhhhhhhhhhhhys:',
    '  /yhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhy/',
    ' ohhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhho',
    '/hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh/',
    ':::::::::::::::::::::::::::::::::::::::::',
    '',
    'user@w-zeke',
    '-------------',
    'OS: Web Browser OS',
    'Host: Personal Blog v1.0',
    'Kernel: JavaScript ES2024',
    'Shell: terminal.js v1.0',
    'Uptime: ∞',
    'Theme: Terminal Dark',
    'Font: Consolas Mono',
    'Location: -- 待设置 --',
  ].join('\n');
}

function executeCommand(cmd) {
  cmd = cmd.trim().toLowerCase();
  if (!cmd) return null;

  if (COMMANDS[cmd]) {
    return COMMANDS[cmd].action();
  }

  return `命令未找到: ${cmd}\n输入 "help" 查看可用命令`;
}

function createHistoryEntry(command, output) {
  const entry = document.createElement('div');
  entry.className = 'history-entry';

  const cmdLine = document.createElement('div');
  cmdLine.className = 'entry-command';
  cmdLine.innerHTML = `<span class="prompt">user@w-zeke:~$ </span>${escapeHtml(command)}`;
  entry.appendChild(cmdLine);

  if (output !== null) {
    const outLine = document.createElement('div');
    outLine.className = 'entry-output';
    outLine.textContent = output;
    entry.appendChild(outLine);
  }

  return entry;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function handleInput() {
  const command = terminalInput.value.trim();
  terminalInput.value = '';

  if (!command) return;

  commandHistory.push(command);
  historyIndex = commandHistory.length;

  const output = executeCommand(command);
  const entry = createHistoryEntry(command, output);
  commandHistoryContainer.appendChild(entry);

  terminalBody.scrollTop = terminalBody.scrollHeight;
  commandHistoryContainer.scrollIntoView({ behavior: 'smooth', block: 'end' });

  if (command === 'clear') {
    commandHistoryContainer.innerHTML = '';
  }
}

function focusInput(e) {
  if (e.target === terminalBody || terminalBody.contains(e.target)) {
    if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'A') {
      terminalInput.focus();
    }
  }
}

terminalInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    handleInput();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (historyIndex > 0) {
      historyIndex--;
      terminalInput.value = commandHistory[historyIndex] || '';
    }
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (historyIndex < commandHistory.length - 1) {
      historyIndex++;
      terminalInput.value = commandHistory[historyIndex] || '';
    } else {
      historyIndex = commandHistory.length;
      terminalInput.value = '';
    }
  }
});

document.addEventListener('click', focusInput);
terminalBody.addEventListener('click', focusInput);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    terminalInput.blur();
  }
  if (e.ctrlKey && e.key === 'l') {
    e.preventDefault();
    commandHistoryContainer.innerHTML = '';
  }
});

typeWriter().then(() => {
  terminalInput.focus();
});