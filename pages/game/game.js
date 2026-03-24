const questions = [
  {
    type: '字谜',
    content: '一口咬掉牛尾巴，打一个字',
    options: [
      { text: '告', correct: true },
      { text: '名', correct: false },
      { text: '吕', correct: false },
      { text: '吴', correct: false }
    ]
  },
  {
    type: '猜成语',
    content: '1234569，打一个成语',
    options: [
      { text: '七零八落', correct: false },
      { text: '丢三落四', correct: false },
      { text: '七上八下', correct: false },
      { text: '九九归一', correct: true }
    ]
  },
  {
    type: '脑筋急转弯',
    content: '什么饼不能吃？',
    options: [
      { text: '煎饼', correct: false },
      { text: '铁饼', correct: true },
      { text: '烧饼', correct: false },
      { text: '飞饼', correct: false }
    ]
  },
  {
    type: '字谜',
    content: '七人八只眼，打一个字',
    options: [
      { text: '眔', correct: true },
      { text: '看', correct: false },
      { text: '首', correct: false },
      { text: '具', correct: false }
    ]
  },
  {
    type: '猜成语',
    content: '飞机上唱大戏，打一个成语',
    options: [
      { text: '高歌猛进', correct: false },
      { text: '载歌载舞', correct: true },
      { text: '欢天喜地', correct: false },
      { text: '眉飞色舞', correct: false }
    ]
  }
]

Page({
  data: {
    questions: questions,
    currentQuestion: {},
    questionIndex: 0,
    score: 0,
    progress: 0,
    selectedIndex: -1,
    showNext: false,
    isLast: false
  },
  
  onLoad() {
    this.loadQuestion()
  },
  
  loadQuestion() {
    const { questions, questionIndex } = this.data
    if (questionIndex < questions.length) {
      this.setData({
        currentQuestion: questions[questionIndex],
        progress: ((questionIndex + 1) / questions.length) * 100,
        selectedIndex: -1,
        showNext: false,
        isLast: questionIndex === questions.length - 1
      })
    }
  },
  
  selectOption(e) {
    const { selectedIndex, showNext } = this.data
    if (showNext) return
    
    const index = e.currentTarget.dataset.index
    const { currentQuestion, score } = this.data
    const selected = currentQuestion.options[index]
    
    if (selected.correct) {
      this.setData({ score: score + 10 })
    }
    
    this.setData({
      selectedIndex: index,
      showNext: true
    })
  },
  
  nextQuestion() {
    const { questionIndex, questions } = this.data
    if (questionIndex < questions.length - 1) {
      this.setData({ questionIndex: questionIndex + 1 })
      this.loadQuestion()
    } else {
      wx.reLaunch({
        url: '/pages/result/result'
      })
    }
  }
})
