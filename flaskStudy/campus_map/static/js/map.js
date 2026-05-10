document.addEventListener('DOMContentLoaded', function() {

function isColliding(rect1, rect2) {
  return !(
    rect1.right <= rect2.left ||
    rect1.left >= rect2.right ||
    rect1.bottom <= rect2.top ||
    rect1.top >= rect2.bottom
  );
}

// 计算两点之间距离
function getDistance(x1, y1, x2, y2) {
  let dx = x1 - x2;
  let dy = y1 - y2;
  return Math.sqrt(dx*dx + dy*dy);
}

  // 建筑点击功能
  const buildings = document.querySelectorAll('.building');
  buildings.forEach(building => {
    building.addEventListener('click', function() {
      const name = this.dataset.name;
      const info = this.dataset.info;
      alert(`${name}\n${info}`);
    });
  });

  // 玩家设置
  let player = {
    top: 380,
    left: 15,
    speed: 0.5,
    size: 32
  };

  let keys = {};
  let currentBuilding = null;

  // 键盘监听
  document.addEventListener("keydown", e => {
    keys[e.key.toLowerCase()] = true;
  });
  document.addEventListener("keyup", e => {
    keys[e.key.toLowerCase()] = false;
  });

  // 获取窗口
  const viewport = document.querySelector('.map-viewport');
  const viewWidth = viewport.clientWidth;
  const viewHeight = viewport.clientHeight;

  // 移动 + 视角跟踪
  function movePlayer() {
    // 移动
    if (keys["w"]) player.top -= player.speed;
    if (keys["s"]) player.top += player.speed;
    if (keys["a"]) player.left -= player.speed;
    if (keys["d"]) player.left += player.speed;

    // 更新玩家
    let p = document.getElementById("player");
    p.style.top = player.top + "px";
    p.style.left = player.left + "px";

    // ========== 镜头跟随（修复版！） ==========
    const scrollX = player.left + player.size/2 - viewWidth/2;
    const scrollY = player.top + player.size/2 - viewHeight/2;
    viewport.scrollLeft = scrollX;
    viewport.scrollTop = scrollY;

 // ========== 碰到建筑就高亮（真正碰撞检测） ==========
// ========== 碰到建筑才高亮（缩小碰撞框） ==========
buildings.forEach(b => {
  const bRect = b.getBoundingClientRect();
  const mapRect = document.querySelector('.map-box').getBoundingClientRect();

  const building = {
    left:   bRect.left - mapRect.left,
    top:    bRect.top  - mapRect.top,
    right:  bRect.left - mapRect.left + bRect.width,
    bottom: bRect.top  - mapRect.top + bRect.height
  };

  // 🔥 缩小狗的碰撞矩形：向内缩 8px
  const padding = 12;
  const dog = {
    left:   player.left + padding,
    top:    player.top  + padding,
    right:  player.left + player.size - padding,
    bottom: player.top  + player.size - padding
  };

  if (isColliding(dog, building)) {
    b.style.border = '3px solid #ff3300';
    b.style.backgroundColor = 'rgba(255,200,0,0.25)';
    currentBuilding = b;
  } else {
    b.style.border = '';
    b.style.backgroundColor = '';
  }
});

    requestAnimationFrame(movePlayer);
  }

  movePlayer();
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && currentBuilding) {
    alert(currentBuilding.dataset.name + '\n' + currentBuilding.dataset.info);
  }
});
});