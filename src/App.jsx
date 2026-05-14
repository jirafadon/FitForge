const exercises = [
  {
    name:'Press Inclinado',
    muscle:'Pecho Superior',
    image:'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop'
  },
  {
    name:'Peso Muerto',
    muscle:'Espalda Baja',
    image:'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop'
  },
  {
    name:'Sentadilla',
    muscle:'Cuádriceps',
    image:'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop'
  },
  {
    name:'Dominadas',
    muscle:'Espalda',
    image:'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop'
  },
  {
    name:'Curl Bíceps',
    muscle:'Bíceps',
    image:'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1200&auto=format&fit=crop'
  },
  {
    name:'Press Militar',
    muscle:'Hombros',
    image:'https://images.unsplash.com/photo-1599058917765-a780eda07a3e?q=80&w=1200&auto=format&fit=crop'
  }
]

export default function App(){
  return (
    <div className="app">
      <section className="hero">
        <div className="badge">
          IA Fitness + Analytics + Progress Tracking
        </div>

        <h1>
          FITFORGE
          <span className="gradient"> ULTIMATE</span>
        </h1>

        <p className="subtitle">
          Plataforma fitness premium con diseño moderno, seguimiento avanzado,
          biblioteca de ejercicios, progreso visual y experiencia estilo app profesional.
        </p>
      </section>

      <section className="stats">
        <div className="card">
          <h3>Volumen semanal</h3>
          <div className="big">12.480kg</div>
        </div>

        <div className="card">
          <h3>Entrenamientos</h3>
          <div className="big">128</div>
        </div>

        <div className="card">
          <h3>Streak</h3>
          <div className="big">24 días</div>
        </div>

        <div className="card">
          <h3>Nivel</h3>
          <div className="big">Atleta Pro</div>
        </div>
      </section>

      <section className="section">
        <h1 style={{fontSize:'54px'}}>Ejercicios Premium</h1>

        <div className="grid">
          {exercises.map((exercise)=>(
            <div className="exercise" key={exercise.name}>
              <img src={exercise.image} alt={exercise.name} />

              <div className="exercise-content">
                <div className="badge">
                  {exercise.muscle}
                </div>

                <h2>{exercise.name}</h2>

                <div>
                  Series sugeridas: 4 x 10
                </div>

                <div className="progress">
                  <div />
                </div>

                <button className="button">
                  Ver ejercicio
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="card">
          <h1 style={{marginTop:0}}>Progreso Semanal</h1>

          <div style={{
            display:'flex',
            alignItems:'end',
            gap:'14px',
            height:'260px',
            marginTop:'40px'
          }}>
            {[30,50,40,70,90,60,100].map((v,i)=>(
              <div key={i} style={{flex:1,textAlign:'center'}}>
                <div style={{
                  height:`${v}%`,
                  borderRadius:'20px 20px 0 0',
                  background:'linear-gradient(180deg,#8b5cf6,#2563eb)'
                }}/>
                <div style={{marginTop:'10px',color:'#777'}}>
                  {['L','M','M','J','V','S','D'][i]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        FitForge Ultimate • Plataforma Fitness Premium
      </footer>
    </div>
  )
}