import { useState } from 'react'
import './App.css'

function App() {
  const [numbers, setNumbers] = useState<number[]>([])

  const generateNumbers = () => {
    const lottoNumbers: number[] = []
    while (lottoNumbers.length < 6) {
      const num = Math.floor(Math.random() * 45) + 1
      if (!lottoNumbers.includes(num)) {
        lottoNumbers.push(num)
      }
    }
    setNumbers(lottoNumbers.sort((a, b) => a - b))
  }

  const getBallColor = (num: number) => {
    if (num <= 10) return 'ball-yellow'
    if (num <= 20) return 'ball-blue'
    if (num <= 30) return 'ball-red'
    if (num <= 40) return 'ball-grey'
    return 'ball-green'
  }

  return (
    <div className="lotto-container">
      <h1>로또 번호 추천기</h1>
      <p className="subtitle">당신의 행운의 숫자를 확인해보세요!</p>
      
      <div className="balls-container">
        {numbers.length > 0 ? (
          numbers.map((num, idx) => (
            <div key={idx} className={`ball ${getBallColor(num)} animate-pop`}>
              {num}
            </div>
          ))
        ) : (
          <div className="placeholder">번호 생성을 눌러주세요</div>
        )}
      </div>

      <button className="generate-btn" onClick={generateNumbers}>
        번호 생성하기
      </button>

      {numbers.length > 0 && (
        <button className="reset-btn" onClick={() => setNumbers([])}>
          초기화
        </button>
      )}
    </div>
  )
}

export default App
