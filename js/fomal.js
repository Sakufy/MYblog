/**
 * Fomalhaut Theme JavaScript
 * 参考自 https://github.com/fomalhaut1998/hexo-theme-Fomalhaut
 */

// 页面加载完成后执行
window.onload = function() {
  // 初始化背景
  initBackground();
  
  // 初始化美化模块
  initBeautyModule();
  
  // 初始化阅读进度
  initReadingProgress();
  
  // 初始化导航栏标题
  initNavTitle();
  
  // 初始化欢迎信息
  initWelcomeMessage();
  
  // 初始化搜索框修复
  initSearchFix();
  
  // 初始化页脚计时器
  createtime();
};

// 初始化背景
function initBackground() {
  // 创建背景样式元素
  let style = document.createElement('style');
  style.id = 'defineBg';
  document.head.appendChild(style);
  
  // 设置背景图
  document.getElementById('defineBg').innerText = `:root{
    --default-bg: url(https://lskypro.acozycotage.net/Fomalhaut/img/dm14.webp);
    --darkmode-bg:url(https://lskypro.acozycotage.net/Fomalhaut/img/yuanshen1.webp);
    --mobileday-bg: url(https://lskypro.acozycotage.net/Fomalhaut/img/snow.webp);
    --mobilenight-bg: url(https://lskypro.acozycotage.net/Fomalhaut/img/mb8.webp);
  }`;
  
  // 监听主题切换
  document.addEventListener('themeChanged', function(e) {
    updateBackground(e.detail.theme);
  });
  
  // 监听窗口大小变化
  window.addEventListener('resize', function() {
    updateBackground(document.documentElement.getAttribute('data-theme'));
  });
  
  // 应用初始背景
  updateBackground(document.documentElement.getAttribute('data-theme'));
}

// 更新背景
function updateBackground(theme) {
  let isMobile = document.body.clientWidth <= 768;
  let bgUrl;
  
  if (isMobile) {
    bgUrl = theme === 'dark' ? 'var(--mobilenight-bg)' : 'var(--mobileday-bg)';
  } else {
    bgUrl = theme === 'dark' ? 'var(--darkmode-bg)' : 'var(--default-bg)';
  }
  
  // 检查是否有自定义背景
  let customBg = localStorage.getItem('custom-bg');
  if (customBg) {
    bgUrl = customBg;
  }
  
  document.body.style.backgroundImage = bgUrl;
  document.body.style.backgroundSize = 'cover';
  document.body.style.backgroundPosition = 'center';
  document.body.style.backgroundRepeat = 'no-repeat';
  document.body.style.backgroundAttachment = 'fixed';
}

// 初始化阅读进度
function initReadingProgress() {
  window.onscroll = percent;
  document.addEventListener('pjax:complete', function () {
    window.onscroll = percent;
  });
}

// 页面百分比
function percent() {
  // 先让菜单栏消失
  try {
    if (typeof rmf !== 'undefined') {
      rmf.showRightMenu(false);
      $('.rmMask').attr('style', 'display: none');
    }
  } catch (err) {
    // 忽略错误
  }

  let a = document.documentElement.scrollTop, // 卷去高度
    b = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight, document.body.offsetHeight, document.documentElement.offsetHeight, document.body.clientHeight, document.documentElement.clientHeight) - document.documentElement.clientHeight, // 整个网页高度 减去 可视高度
    result = Math.round(a / b * 100), // 计算百分比
    btn = document.querySelector("#go-up"); // 获取按钮

  if (btn) {
    if (result < 95) { // 如果阅读进度小于95% 就显示百分比
      let percentElement = btn.querySelector('.percent');
      let iconElement = btn.querySelector('.icon');
      if (percentElement) percentElement.style.display = 'block';
      if (iconElement) iconElement.style.display = 'none';
      if (percentElement) percentElement.innerHTML = result + '<span>%</span>';
    } else { // 如果大于95%就显示回到顶部图标
      let percentElement = btn.querySelector('.percent');
      let iconElement = btn.querySelector('.icon');
      if (percentElement) percentElement.style.display = 'none';
      if (iconElement) iconElement.style.display = 'block';
    }
  }
}

// 初始化导航栏标题
function initNavTitle() {
  document.addEventListener('pjax:complete', tonav);
  tonav();
}

// 导航栏显示标题
function tonav() {
  try {
    document.getElementById("name-container").setAttribute("style", "display:none");
  } catch (err) {
    // 忽略错误
  }
  
  var position = $(window).scrollTop();
  $(window).scroll(function () {
    var scroll = $(window).scrollTop();
    if (scroll > position) {
      try {
        document.getElementById("name-container").setAttribute("style", "");
        document.getElementsByClassName("menus_items")[1].setAttribute("style", "display:none!important");
      } catch (err) {
        // 忽略错误
      }
    } else {
      try {
        document.getElementsByClassName("menus_items")[1].setAttribute("style", "");
        document.getElementById("name-container").setAttribute("style", "display:none");
      } catch (err) {
        // 忽略错误
      }
    }
    position = scroll;
  });
  
  // 修复没有弄右键菜单的童鞋无法回顶部的问题
  try {
    document.getElementById("page-name").innerText = document.title.split(" | ")[0];
  } catch (err) {
    // 忽略错误
  }
}

// 滚动到顶部
function scrollToTop() {
  try {
    document.getElementsByClassName("menus_items")[1].setAttribute("style", "");
    document.getElementById("name-container").setAttribute("style", "display:none");
  } catch (err) {
    // 忽略错误
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 初始化欢迎信息
function initWelcomeMessage() {
  // 尝试获取位置信息
  try {
    // get请求
    $.ajax({
      type: 'get',
      url: 'https://apis.map.qq.com/ws/location/v1/ip',
      data: {
        key: '',  // 这里要写你的KEY!!!
        output: 'jsonp',
      },
      dataType: 'jsonp',
      success: function (res) {
        showWelcome(res);
      },
      error: function () {
        // 如果获取失败，显示默认欢迎信息
        showDefaultWelcome();
      }
    });
  } catch (err) {
    // 如果出错，显示默认欢迎信息
    showDefaultWelcome();
  }
  
  // 如果使用了pjax在加上下面这行代码
  document.addEventListener('pjax:complete', function() {
    showDefaultWelcome();
  });
}

// 计算距离
function getDistance(e1, n1, e2, n2) {
  const R = 6371
  const { sin, cos, asin, PI, hypot } = Math
  let getPoint = (e, n) => {
    e *= PI / 180
    n *= PI / 180
    return { x: cos(n) * cos(e), y: cos(n) * sin(e), z: sin(n) }
  }

  let a = getPoint(e1, n1)
  let b = getPoint(e2, n2)
  let c = hypot(a.x - b.x, a.y - b.y, a.z - b.z)
  let r = asin(c / 2) * 2 * R
  return Math.round(r);
}

// 显示欢迎信息
function showWelcome(ipLoacation) {
  let dist = getDistance(113.34499552, 23.15537143, ipLoacation.result.location.lng, ipLoacation.result.location.lat); //这里换成自己的经纬度
  let pos = ipLoacation.result.ad_info.nation;
  let ip = ipLoacation.result.ip;
  let posdesc;
  
  // 根据国家、省份、城市信息自定义欢迎语
  switch (ipLoacation.result.ad_info.nation) {
    case "日本":
      posdesc = "よろしく，一起去看樱花吗";
      break;
    case "美国":
      posdesc = "Let us live in peace!";
      break;
    case "英国":
      posdesc = "想同你一起夜乘伦敦眼";
      break;
    case "俄罗斯":
      posdesc = "干了这瓶伏特加！";
      break;
    case "法国":
      posdesc = "C'est La Vie";
      break;
    case "德国":
      posdesc = "Die Zeit verging im Fluge.";
      break;
    case "澳大利亚":
      posdesc = "一起去大堡礁吧！";
      break;
    case "加拿大":
      posdesc = "拾起一片枫叶赠予你";
      break;
    case "中国":
      pos = ipLoacation.result.ad_info.province + " " + ipLoacation.result.ad_info.city + " " + ipLoacation.result.ad_info.district;
      ip = ipLoacation.result.ip;
      switch (ipLoacation.result.ad_info.province) {
        case "北京市":
          posdesc = "北——京——欢迎你~~~";
          break;
        case "上海市":
          posdesc = "众所周知，中国只有两个城市。";
          break;
        case "广东省":
          posdesc = "老板来两斤福建人。";
          break;
        default:
          posdesc = "带我去你的城市逛逛吧！";
          break;
      }
      break;
    default:
      posdesc = "带我去你的国家逛逛吧。";
      break;
  }

  // 根据本地时间切换欢迎语
  let timeChange;
  let date = new Date();
  if (date.getHours() >= 5 && date.getHours() < 11) timeChange = "<span>上午好</span>，一日之计在于晨！";
  else if (date.getHours() >= 11 && date.getHours() < 13) timeChange = "<span>中午好</span>，该摸鱼吃午饭了。";
  else if (date.getHours() >= 13 && date.getHours() < 15) timeChange = "<span>下午好</span>，懒懒地睡个午觉吧！";
  else if (date.getHours() >= 15 && date.getHours() < 16) timeChange = "<span>三点几啦</span>，一起饮茶呀！";
  else if (date.getHours() >= 16 && date.getHours() < 19) timeChange = "<span>夕阳无限好！</span>";
  else if (date.getHours() >= 19 && date.getHours() < 24) timeChange = "<span>晚上好</span>，夜生活嗨起来！";
  else timeChange = "夜深了，早点休息，少熬夜。";

  try {
    // 自定义文本和需要放的位置
    let welcomeElement = document.getElementById("welcome-info");
    if (welcomeElement) {
      welcomeElement.innerHTML = 
        `<b><center>🎉 欢迎信息 🎉</center>&emsp;&emsp;欢迎来自 <span style="color:var(--theme-color)">${pos}</span> 的小伙伴，${timeChange}您现在距离站长约 <span style="color:var(--theme-color)">${dist}</span> 公里，当前的IP地址为： <span style="color:var(--theme-color)">${ip}</span>， ${posdesc}</b>`;
    }
  } catch (err) {
    // 忽略错误
  }
}

// 显示默认欢迎信息
function showDefaultWelcome() {
  // 根据本地时间切换欢迎语
  let timeChange;
  let date = new Date();
  if (date.getHours() >= 5 && date.getHours() < 11) timeChange = "<span>上午好</span>，一日之计在于晨！";
  else if (date.getHours() >= 11 && date.getHours() < 13) timeChange = "<span>中午好</span>，该摸鱼吃午饭了。";
  else if (date.getHours() >= 13 && date.getHours() < 15) timeChange = "<span>下午好</span>，懒懒地睡个午觉吧！";
  else if (date.getHours() >= 15 && date.getHours() < 16) timeChange = "<span>三点几啦</span>，一起饮茶呀！";
  else if (date.getHours() >= 16 && date.getHours() < 19) timeChange = "<span>夕阳无限好！</span>";
  else if (date.getHours() >= 19 && date.getHours() < 24) timeChange = "<span>晚上好</span>，夜生活嗨起来！";
  else timeChange = "夜深了，早点休息，少熬夜。";

  try {
    // 自定义文本和需要放的位置
    let welcomeElement = document.getElementById("welcome-info");
    if (welcomeElement) {
      welcomeElement.innerHTML = 
        `<b><center>🎉 欢迎信息 🎉</center>&emsp;&emsp;欢迎访问我的博客，${timeChange}希望你在这里度过愉快的时光！</b>`;
    }
  } catch (err) {
    // 忽略错误
  }
}

// 初始化美化模块
function initBeautyModule() {
  // 雪花开关默认设置
  if (localStorage.getItem("snow") == undefined) {
    localStorage.setItem("snow", "none");
  }
  
  // 创建美化模块按钮
  createBeautyButton();
}

// 创建美化模块按钮
function createBeautyButton() {
  try {
    let button = document.createElement('div');
    button.id = 'beauty-module-button';
    button.innerHTML = '<i class="fas fa-magic"></i>';
    button.style.position = 'fixed';
    button.style.bottom = '30px';
    button.style.right = '30px';
    button.style.width = '50px';
    button.style.height = '50px';
    button.style.borderRadius = '50%';
    button.style.backgroundColor = '#49b1f5';
    button.style.color = 'white';
    button.style.display = 'flex';
    button.style.alignItems = 'center';
    button.style.justifyContent = 'center';
    button.style.cursor = 'pointer';
    button.style.zIndex = '9999';
    button.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
    button.style.fontSize = '20px';
    button.style.padding = '0';
    button.style.transition = 'all 0.3s ease';
    
    button.addEventListener('click', function() {
      openBeautyModule();
    });
    
    button.addEventListener('mouseover', function() {
      button.style.transform = 'scale(1.1)';
      button.style.backgroundColor = '#66c0f4';
    });
    
    button.addEventListener('mouseout', function() {
      button.style.transform = 'scale(1)';
      button.style.backgroundColor = '#49b1f5';
    });
    
    document.body.appendChild(button);
    console.log('美化模块按钮创建成功');
  } catch (error) {
    console.error('创建美化模块按钮时出错:', error);
  }
}

// 打开美化模块
function openBeautyModule() {
  // 创建一个弹出窗口
  let modal = document.createElement('div');
  modal.id = 'beauty-modal';
  modal.style.position = 'fixed';
  modal.style.top = '0';
  modal.style.left = '0';
  modal.style.width = '100%';
  modal.style.height = '100%';
  modal.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
  modal.style.display = 'flex';
  modal.style.alignItems = 'center';
  modal.style.justifyContent = 'center';
  modal.style.zIndex = '10000';
  modal.style.animation = 'fadeIn 0.3s ease-out';
  
  // 弹出窗口内容
  modal.innerHTML = `
    <div style="background-color: white; padding: 20px; border-radius: 8px; width: 90%; max-width: 800px; max-height: 80vh; overflow-y: auto;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h2 style="margin-top: 0; color: #49b1f5;">美化设置</h2>
        <button onclick="document.getElementById('beauty-modal').remove()" style="padding: 8px 16px; background-color: #666; color: white; border: none; border-radius: 4px; cursor: pointer;">
          关闭
        </button>
      </div>
      
      <!-- 显示偏好 -->
      <div style="margin-bottom: 30px; padding: 15px; background-color: #f9f9f9; border-radius: 8px;">
        <h3 style="margin-top: 0; color: #333;">一、显示偏好</h3>
        
        <div class="content" style="display:flex; flex-wrap: wrap; gap: 20px; margin-bottom: 15px;">
          <div style="display: flex; align-items: center;">
            <div class="content-text" style="font-weight:bold; padding-right: 10px;"> 雪花特效 </div>
            <input type="checkbox" id="snowSet" ${localStorage.getItem('snow') === 'block' ? 'checked' : ''} onclick="toggleSnow()">
          </div>
          <div style="display: flex; align-items: center;">
            <div class="content-text" style="font-weight:bold; padding-right: 10px;"> 侧边栏 </div>
            <input type="checkbox" id="rightSideSet" checked onclick="toggleRightside()">
          </div>
        </div>
      </div>
      
      <!-- 字体设置 -->
      <div style="margin-bottom: 30px; padding: 15px; background-color: #f9f9f9; border-radius: 8px;">
        <h3 style="margin-top: 0; color: #333;">二、字体设置</h3>
        <p style="margin-bottom: 15px; color: #666; font-size: 14px;">选择网站的字体</p>
        <div style="display: flex; flex-wrap: wrap; gap: 10px;">
          <button class="font-option" onclick="setFont('default')" style="padding: 8px 16px; border: 1px solid #ddd; border-radius: 20px; background-color: white; cursor: pointer; transition: all 0.3s ease;">默认字体</button>
          <button class="font-option" onclick="setFont('Microsoft YaHei')" style="padding: 8px 16px; border: 1px solid #ddd; border-radius: 20px; background-color: white; cursor: pointer; transition: all 0.3s ease; font-family: 'Microsoft YaHei'">微软雅黑</button>
          <button class="font-option" onclick="setFont('SimSun')" style="padding: 8px 16px; border: 1px solid #ddd; border-radius: 20px; background-color: white; cursor: pointer; transition: all 0.3s ease; font-family: 'SimSun'">宋体</button>
          <button class="font-option" onclick="setFont('SimHei')" style="padding: 8px 16px; border: 1px solid #ddd; border-radius: 20px; background-color: white; cursor: pointer; transition: all 0.3s ease; font-family: 'SimHei'">黑体</button>
        </div>
      </div>
      
      <!-- 主题颜色 -->
      <div style="margin-bottom: 30px; padding: 15px; background-color: #f9f9f9; border-radius: 8px;">
        <h3 style="margin-top: 0; color: #333;">三、主题颜色</h3>
        <p style="margin-bottom: 15px; color: #666; font-size: 14px;">选择网站的主题颜色</p>
        <div style="display: flex; gap: 10px;">
          <div class="color-option" style="width: 40px; height: 40px; background-color: #49b1f5; border-radius: 50%; cursor: pointer; transition: transform 0.3s ease; border: 2px solid transparent;" onclick="changeThemeColor('#49b1f5')"></div>
          <div class="color-option" style="width: 40px; height: 40px; background-color: #667eea; border-radius: 50%; cursor: pointer; transition: transform 0.3s ease; border: 2px solid transparent;" onclick="changeThemeColor('#667eea')"></div>
          <div class="color-option" style="width: 40px; height: 40px; background-color: #f06292; border-radius: 50%; cursor: pointer; transition: transform 0.3s ease; border: 2px solid transparent;" onclick="changeThemeColor('#f06292')"></div>
          <div class="color-option" style="width: 40px; height: 40px; background-color: #4caf50; border-radius: 50%; cursor: pointer; transition: transform 0.3s ease; border: 2px solid transparent;" onclick="changeThemeColor('#4caf50')"></div>
          <div class="color-option" style="width: 40px; height: 40px; background-color: #ff9800; border-radius: 50%; cursor: pointer; transition: transform 0.3s ease; border: 2px solid transparent;" onclick="changeThemeColor('#ff9800')"></div>
          <div class="color-option" style="width: 40px; height: 40px; background-color: #9c27b0; border-radius: 50%; cursor: pointer; transition: transform 0.3s ease; border: 2px solid transparent;" onclick="changeThemeColor('#9c27b0')"></div>
          <div class="color-option" style="width: 40px; height: 40px; background-color: #f44336; border-radius: 50%; cursor: pointer; transition: transform 0.3s ease; border: 2px solid transparent;" onclick="changeThemeColor('#f44336')"></div>
          <div class="color-option" style="width: 40px; height: 40px; background-color: #795548; border-radius: 50%; cursor: pointer; transition: transform 0.3s ease; border: 2px solid transparent;" onclick="changeThemeColor('#795548')"></div>
        </div>
      </div>
      
      <!-- 背景设置 -->
      <div style="margin-bottom: 30px; padding: 15px; background-color: #f9f9f9; border-radius: 8px;">
        <h3 style="margin-top: 0; color: #333;">四、背景设置</h3>
        <p style="margin-bottom: 15px; color: #666; font-size: 14px;">选择你喜欢的背景图片</p>
        <center><button onclick="resetBg()" style="background:var(--theme-color);display:block;width:35%;padding:10px 0;border-radius:30px;color:white; margin-bottom: 15px;"><i class="fas fa-redo"></i>&nbsp;恢复默认背景</button></center>
        
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <div class="bg-option" style="width: 100px; height: 100px; background-image: url(https://lskypro.acozycotage.net/Fomalhaut/img/dm14.webp); background-size: cover; border-radius: 8px; cursor: pointer; transition: transform 0.3s ease; border: 2px solid transparent;" onclick="changeBg('url(https://lskypro.acozycotage.net/Fomalhaut/img/dm14.webp)')"></div>
          <div class="bg-option" style="width: 100px; height: 100px; background-image: url(https://lskypro.acozycotage.net/Fomalhaut/img/yuanshen1.webp); background-size: cover; border-radius: 8px; cursor: pointer; transition: transform 0.3s ease; border: 2px solid transparent;" onclick="changeBg('url(https://lskypro.acozycotage.net/Fomalhaut/img/yuanshen1.webp)')"></div>
          <div class="bg-option" style="width: 100px; height: 100px; background-image: url(https://lskypro.acozycotage.net/Fomalhaut/img/snow.webp); background-size: cover; border-radius: 8px; cursor: pointer; transition: transform 0.3s ease; border: 2px solid transparent;" onclick="changeBg('url(https://lskypro.acozycotage.net/Fomalhaut/img/snow.webp)')"></div>
          <div class="bg-option" style="width: 100px; height: 100px; background-image: url(https://lskypro.acozycotage.net/Fomalhaut/img/mb8.webp); background-size: cover; border-radius: 8px; cursor: pointer; transition: transform 0.3s ease; border: 2px solid transparent;" onclick="changeBg('url(https://lskypro.acozycotage.net/Fomalhaut/img/mb8.webp)')"></div>
        </div>
        
        <h4 style="margin-top: 20px; margin-bottom: 10px; color: #333;">自定义背景</h4>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <input type="text" id="custom-bg-input" size="50" placeholder="请输入背景图片链接" style="padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
          <button onclick="setCustomBg()" style="padding: 8px 16px; background-color: var(--theme-color); color: white; border: none; border-radius: 4px; cursor: pointer;">设置</button>
        </div>
      </div>
      
      <!-- 重置设置 -->
      <div style="padding: 15px; background-color: #f9f9f9; border-radius: 8px;">
        <h3 style="margin-top: 0; color: #333;">五、重置设置</h3>
        <p style="margin-bottom: 15px; color: #666; font-size: 14px;">恢复默认设置</p>
        <button onclick="resetSettings()" style="padding: 10px 20px; background-color: #f44336; color: white; border: none; border-radius: 20px; cursor: pointer; transition: all 0.3s ease;">
          重置所有设置
        </button>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // 添加动画样式
  let style = document.createElement('style');
  style.innerHTML = `
    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
    .bg-option:hover,
    .color-option:hover,
    .font-option:hover {
      transform: scale(1.1);
    }
    .bg-option.active,
    .color-option.active,
    .font-option.active {
      border-color: #49b1f5;
      box-shadow: 0 0 10px rgba(73, 177, 245, 0.5);
    }
    .font-option.active {
      background-color: #49b1f5;
      color: white;
      border-color: #49b1f5;
    }
  `;
  document.head.appendChild(style);
  
  // 初始化当前选中的选项
  initBeautyModuleOptions();
}

// 初始化美化模块选项
function initBeautyModuleOptions() {
  // 应用当前主题颜色
  let currentColor = localStorage.getItem('theme-color') || '#49b1f5';
  changeThemeColor(currentColor);
  
  // 应用当前字体
  let currentFont = localStorage.getItem('font') || 'default';
  setFont(currentFont);
}

// 改变主题颜色
function changeThemeColor(color) {
  // 保存到本地存储
  localStorage.setItem('theme-color', color);
  
  // 创建或更新样式
  let style = document.getElementById('theme-color-style');
  if (!style) {
    style = document.createElement('style');
    style.id = 'theme-color-style';
    document.head.appendChild(style);
  }
  
  style.innerHTML = `
    :root {
      --theme-color: ${color};
    }
    
    #beauty-module-button,
    .button:hover {
      background-color: ${color} !important;
    }
    
    #site-title {
      background: linear-gradient(45deg, ${color}, ${adjustColor(color, -20)});
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
  `;
  
  // 更新选中状态
  let colorOptions = document.querySelectorAll('.color-option');
  colorOptions.forEach(option => {
    if (option.style.backgroundColor === color) {
      option.classList.add('active');
    } else {
      option.classList.remove('active');
    }
  });
}

// 调整颜色亮度
function adjustColor(color, amount) {
  let num = parseInt(color.replace("#", ""), 16);
  let amt = Math.round(2.55 * amount);
  let R = (num >> 16) + amt;
  let G = (num >> 8 & 0x00FF) + amt;
  let B = (num & 0x0000FF) + amt;
  return "#" + (0x1000000 + (R<255?R<1?0:R:255)*0x10000 + (G<255?G<1?0:G:255)*0x100 + (B<255?B<1?0:B:255)).toString(16).slice(1);
}

// 改变字体
function setFont(font) {
  // 保存到本地存储
  localStorage.setItem('font', font);
  
  // 创建或更新样式
  let style = document.getElementById('font-style');
  if (!style) {
    style = document.createElement('style');
    style.id = 'font-style';
    document.head.appendChild(style);
  }
  
  let fontFamily = font === 'default' ? '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' : font;
  
  style.innerHTML = `
    body {
      font-family: ${fontFamily} !important;
    }
  `;
  
  // 更新选中状态
  let fontOptions = document.querySelectorAll('.font-option');
  fontOptions.forEach(option => {
    option.classList.remove('active');
  });
  
  // 这里简化处理，实际应该根据字体名称匹配
}

// 切换背景
function changeBg(bgUrl) {
  document.body.style.backgroundImage = bgUrl;
  localStorage.setItem('custom-bg', bgUrl);
  
  // 更新选中状态
  let bgOptions = document.querySelectorAll('.bg-option');
  bgOptions.forEach(option => {
    option.classList.remove('active');
  });
}

// 设置自定义背景
function setCustomBg() {
  let input = document.getElementById('custom-bg-input');
  let bgUrl = input.value.trim();
  if (bgUrl) {
    changeBg(`url(${bgUrl})`);
    input.value = '';
  }
}

// 恢复默认背景
function resetBg() {
  localStorage.removeItem('custom-bg');
  updateBackground(document.documentElement.getAttribute('data-theme'));
}

// 雪花效果
function toggleSnow() {
  let snow = document.getElementById('snow-container');
  if (!snow) {
    snow = document.createElement('div');
    snow.id = 'snow-container';
    document.body.appendChild(snow);
  }
  
  let display = localStorage.getItem('snow') === 'block' ? 'none' : 'block';
  snow.style.display = display;
  localStorage.setItem('snow', display);
  
  if (display === 'block') {
    createSnow();
  }
}

// 创建雪花
function createSnow() {
  let container = document.getElementById('snow-container');
  container.innerHTML = '';
  
  for (let i = 0; i < 50; i++) {
    let snowflake = document.createElement('div');
    snowflake.className = 'snowflake';
    snowflake.style.position = 'absolute';
    snowflake.style.top = '-10px';
    snowflake.style.left = Math.random() * 100 + '%';
    snowflake.style.width = Math.random() * 10 + 5 + 'px';
    snowflake.style.height = Math.random() * 10 + 5 + 'px';
    snowflake.style.backgroundColor = 'white';
    snowflake.style.borderRadius = '50%';
    snowflake.style.opacity = Math.random() * 0.8 + 0.2;
    snowflake.style.animation = 'snowfall ' + (Math.random() * 10 + 10) + 's linear infinite';
    snowflake.style.zIndex = '1';
    
    container.appendChild(snowflake);
  }
  
  // 添加雪花动画
  let style = document.createElement('style');
  style.innerHTML = `
    @keyframes snowfall {
      0% {
        transform: translateY(-10px) rotate(0deg);
      }
      100% {
        transform: translateY(100vh) rotate(360deg);
      }
    }
  `;
  document.head.appendChild(style);
}

// 切换侧边栏
function toggleRightside() {
  // 这里简化处理，实际应该调用主题的侧边栏切换方法
  alert('侧边栏切换功能开发中...');
}

// 重置设置
function resetSettings() {
  // 清除本地存储
  localStorage.removeItem('custom-bg');
  localStorage.removeItem('snow');
  localStorage.removeItem('theme-color');
  localStorage.removeItem('font');
  
  // 重置背景
  updateBackground(document.documentElement.getAttribute('data-theme'));
  
  // 关闭雪花
  let snow = document.getElementById('snow-container');
  if (snow) {
    snow.style.display = 'none';
  }
  
  // 重置主题颜色
  changeThemeColor('#49b1f5');
  
  // 重置字体
  setFont('default');
  
  // 显示成功消息
  alert('设置已重置为默认值');
  
  // 重新加载页面
  location.reload();
}

// 初始化搜索框修复
function initSearchFix() {
  // 搜索框修复（参考Fomalhaut的修复方案）
  // 注释掉可能导致问题的代码
  /*
  searchSize();
  window.addEventListener('resize', searchSize)
  // 搜索窗口自适应
  function searchSize() {
    // 只需要适应手机端
    if (document.body.clientWidth > 768) return
    let div = document.querySelector('#algolia-hits')
    // 监听插入，如果有插入则根据可视高度动态设置最大高度
    div.addEventListener('DOMNodeInserted', () => {
      div.children[0].style.maxHeight = (document.documentElement.clientHeight - 210) + 'px'
    })
  }
  */
}

//----------------------------------------------------------------

/* 页脚计时器 start */
var now = new Date();
function createtime() {
  // 当前时间
  now.setTime(now.getTime() + 1000);
  var start = new Date("08/01/2022 00:00:00"); // 旅行者1号开始计算的时间
  var dis = Math.trunc(23400000000 + ((now - start) / 1000) * 17); // 距离=秒数*速度 记住转换毫秒
  var unit = (dis / 149600000).toFixed(6);  // 天文单位
  // 网站诞生时间
  var grt = new Date("03/17/2026 00:00:00"); // 修改为当前日期
  var days = (now - grt) / 1e3 / 60 / 60 / 24,
    dnum = Math.floor(days),
    hours = (now - grt) / 1e3 / 60 / 60 - 24 * dnum,
    hnum = Math.floor(hours);
  1 == String(hnum).length && (hnum = "0" + hnum);
  var minutes = (now - grt) / 1e3 / 60 - 1440 * dnum - 60 * hnum,
    mnum = Math.floor(minutes);
  1 == String(mnum).length && (mnum = "0" + mnum);
  var seconds = (now - grt) / 1e3 - 86400 * dnum - 3600 * hnum - 60 * mnum,
    snum = Math.round(seconds);
  1 == String(snum).length && (snum = "0" + snum);
  let currentTimeHtml = "";
  (currentTimeHtml =
    hnum < 18 && hnum >= 9
      ? `<img class='boardsign' src='https://lskypro.acozycotage.net/Fomalhaut/badge/F小屋-科研摸鱼中.svg' title='什么时候能够实现财富自由呀~'><br> <div style="font-size:13px;font-weight:bold">本站居然运行了 ${dnum} 天 ${hnum} 小时 ${mnum} 分 ${snum} 秒 <i id="heartbeat" class='fas fa-heartbeat'></i> <br> 旅行者 1 号当前距离地球 ${dis} 千米，约为 ${unit} 个天文单位 🚀</div>`
      : `<img class='boardsign' src='https://lskypro.acozycotage.net/Fomalhaut/badge/F小屋-下班休息啦.svg' title='下班了就该开开心心地玩耍~'><br> <div style="font-size:13px;font-weight:bold">本站居然运行了 ${dnum} 天 ${hnum} 小时 ${mnum} 分 ${snum} 秒 <i id="heartbeat" class='fas fa-heartbeat'></i> <br> 旅行者 1 号当前距离地球 ${dis} 千米，约为 ${unit} 个天文单位 🚀</div>`),
    document.getElementById("workboard") &&
    (document.getElementById("workboard").innerHTML = currentTimeHtml);
}
// 设置重复执行函数，周期1000ms
setInterval(() => {
  createtime();
}, 1000);

/*页脚计时器 end */
