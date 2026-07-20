// electron/main.js
// const { app, BrowserWindow, Menu } = require('electron')
const { app, BrowserWindow, Menu, ipcMain, screen } = require('electron')
const NODE_ENV = process.env.NODE_ENV
const path = require('path')

process.env['ELECTRON_DISABLE_SECURITY_WARNINGS'] = true

// 关于 窗口
let aboutWindow = null

function createWindow() {
  // 创建主浏览器窗口
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 1000,
    minHeight: 600,
    autoHideMenuBar: false, // 自动隐藏菜单栏
    titleBarStyle: 'hideen',
    frame: false, // 边框窗口
    webPreferences: {
      webSecurity: false,
      devTools: true,
      preload: path.join(__dirname, 'preload.js'), // 隔离vite和Electron之间的状态
      nodeIntegration: true, // 使用页面中可以引入node和electron相关的API
      contextIsolation: false, // 是否在独立 JavaScript 环境中运行 Electron API和指定的preload 脚本
    },
    icon: path.join(__dirname, '../dist/icon.ico'),
  })

  // 主进程监听
  ipcMain.on('window-max', (event, arg) => {
    mainWindow.maximize()
  })
  ipcMain.on('window-unmax', (event, arg) => {
    mainWindow.unmaximize()
  })
  ipcMain.on('window-min', (event, arg) => {
    mainWindow.minimize()
  })
  ipcMain.on('window-close', (event, arg) => {
    mainWindow.close()
  })
  ipcMain.on('window-move-start', (event, arg) => {
    const winPosition = mainWindow.getPosition()
    const cursorPosition = screen.getCursorScreenPoint()
    let x = cursorPosition.x - winPosition[0]
    let y = cursorPosition.y - winPosition[1]
    event.returnValue = JSON.stringify({ x, y })
  })
  ipcMain.on('window-move', (event, arg) => {
    const params = JSON.parse(arg)
    mainWindow.setPosition(params.x, params.y, true)
  })
  ipcMain.on('window-reload', (event, arg) => {
    mainWindow.reload()
  })

  // 菜单模板设置
  let menuTemplate = [
    {
      label: '操作',
      submenu: [
        {
          label: '刷新',
          accelerator: 'ctrl+r',
          click: () => {
            mainWindow.reload()
          },
        },
        // {
        //   type: 'separator',
        // },
        {
          label: '关闭',
          click: () => {
            mainWindow.close()
          },
        },
      ],
    },
    {
      label: '其他',
      submenu: [
        {
          label: '关于',
          click: () => {
            const aboutWin = new BrowserWindow({ width: 500, height: 500, autoHideMenuBar: true, parent: mainWindow, modal: true })
            aboutWin.removeMenu()
            aboutWin.loadFile(path.join(__dirname, '../dist/about.html'))
          },
        },
      ],
    },
  ]
  // 加载菜单
  let buildMenuTemplate = Menu.buildFromTemplate(menuTemplate)
  // Menu.setApplicationMenu(buildMenuTemplate)
  // 隐藏底部菜单栏
  Menu.setApplicationMenu(null)

  // 主窗体要加载的url
  // mainWindow.loadURL('http://localhost:3000')

  // 加载 index.html
  mainWindow.loadURL(
    NODE_ENV === 'development'
      ? `http://localhost:5173/`
      : `file://${path.join(__dirname, '../dist/index.html')}`
  )

  // 打开开发工具
  if (NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools()
  }
  // mainWindow.webContents.openDevTools()
}

ipcMain.on('new-window', (event, arg) => {
  if (arg?.route === '/about') {
    if (aboutWindow) {
      aboutWindow.focus()
      return
    }

    const baseWindowOptions = {
      width: 320,
      height: 320,
      autoHideMenuBar: true,
      fullscreen: false,
      fullscreenable: false,
      maximizable: false,
      resizable: false,
      // frame: false,
      webPreferences: {
        webSecurity: false,
        nodeIntegration: true, // 使用页面中可以引入node和electron相关的API
        contextIsolation: false, // 是否在独立 JavaScript 环境中运行 Electron API和指定的preload 脚本
      },
      icon: path.join(__dirname, '../dist/icon.ico'),
    }
    aboutWindow = new BrowserWindow(baseWindowOptions)
    // aboutWindow.webContents.openDevTools()
    aboutWindow.loadURL(arg.url)
    aboutWindow.on('close', () => {
      aboutWindow = null
    })
  }
})

// 部分 API 在 ready 事件触发后才能使用
app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    // 同行在 macOS 上，当点击 dock 中的应用程序图标时，如果没有其他
    // 打开的窗口，那么程序会重新创建一个窗口
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// 除了 macOS 外，当所有窗口都被关闭的时候退出程序。因此，通常对程序和它们在
// 任务栏上的图标来说。，应当保持活跃状态，知道用户使用 Cmd + Q 退出
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
