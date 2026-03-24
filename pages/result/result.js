Page({
  data: {
    score: 0,
    total: 5,
    correct: 0,
    wrong: 0,
    comment: ''
  },
  
  onLoad() {
    const score = getApp().globalData.score || 0
    const correct = Math.round(score / 10)
    const wrong = this.data.total - correct
    
    let comment = ''
    if (correct === this.data.total) {
      comment = '🎉 太厉害了！全对！你就是猜谜大王！'
    } else if (correct >= 3) {
      comment = '👏 不错的成绩！继续保持！'
    } else if (correct >= 1) {
      comment = '💪 再接再厉，下一次会更好！'
    } else {
      comment = '🤔 加油哦，多积累一些谜语知识吧！'
    }
    
    this.setData({
      score,
      correct,
      wrong,
      comment
    })
  },
  
  replay() {
    getApp().globalData.score = 0
    wx.reLaunch({
      url: '/pages/index/index'
    })
  }
})
