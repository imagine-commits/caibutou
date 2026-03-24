Page({
  data: {
    title: '猜不透',
    subtitle: '趣味猜谜挑战'
  },
  
  startGame() {
    wx.reLaunch({
      url: '/pages/game/game'
    })
  }
})
