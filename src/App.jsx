import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { List, X, Star, WhatsappLogo, Phone, MapPin, Clock, Sparkle, Syringe, Drop, SunHorizon, Eye, Quotes, CaretLeft, CaretRight, Certificate, UserCircle } from '@phosphor-icons/react'

const biz = { name: 'Dr. Afonso Buss', phone: '(48) 99615-0360', whatsapp: '5548996150360', crm: 'CRM-SC 5641', address: 'Baía Sul Medical Center, Sala 120 - Rua Menino Deus, 63, Centro, Florianópolis - SC', rating: 4.8, reviews: 200, whatsappMsg: 'Olá Dr. Afonso! Vi o site e gostaria de agendar uma consulta.' }
const procs = [
  { icon: 'Eye', title: 'Blefaroplastia', desc: 'Rejuvenescimento do olhar com correção de pálpebras.' },
  { icon: 'Sparkle', title: 'Prótese Mamária', desc: 'Próteses de silicone com técnicas minimamente invasivas.' },
  { icon: 'Drop', title: 'Lipoaspiração', desc: 'Lipoescultura HD para contornos definidos e proporcionais.' },
  { icon: 'SunHorizon', title: 'Ritidoplastia', desc: 'Lifting facial para firmeza e jovialidade.' },
  { icon: 'Syringe', title: 'Preenchimento', desc: 'Ácido hialurônico e toxina botulínica para harmonização facial.' },
  { icon: 'UserCircle', title: 'Abdominoplastia', desc: 'Remoção de pele e gordura abdominal.' },
]
const im = { Eye, Sparkle, Drop, SunHorizon, Syringe, UserCircle }
const revs = [
  { name: 'Fernanda M.', text: 'Profissional excepcional! O resultado ficou extremamente natural.', r: 5 },
  { name: 'Carolina L.', text: 'Mais de 25 anos de experiência fazem toda diferença. Me senti segura.', r: 5 },
  { name: 'Juliana P.', text: 'Atendimento humanizado e resultado que superou expectativas.', r: 5 },
]

export default function App() {
  const [sc, setSc] = useState(false); const [mo, setMo] = useState(false); const [cur, setCur] = useState(0)
  useEffect(() => { const h = () => setSc(window.scrollY > 40); window.addEventListener('scroll', h); return () => window.removeEventListener('scroll', h) }, [])
  const nav = ['Procedimentos', 'Credenciais', 'Depoimentos', 'Contato']; const ids = ['procs', 'creds', 'deps', 'contato']
  const waUrl = `https://wa.me/${biz.whatsapp}?text=${encodeURIComponent(biz.whatsappMsg)}`

  return (<>
    <motion.header initial={{y:-100}} animate={{y:0}} transition={{duration:0.8,ease:[0.22,1,0.36,1]}}
      style={{position:'fixed',top:0,left:0,right:0,zIndex:1000,padding:'0 clamp(1rem,4vw,3rem)',height:80,display:'flex',alignItems:'center',justifyContent:'space-between',background:sc?'rgba(250,250,250,0.95)':'rgba(250,250,250,0.7)',backdropFilter:'blur(16px)',borderBottom:sc?'1px solid var(--border)':'1px solid transparent',transition:'all 0.4s'}}>
      <a href="#hero" style={{display:'flex',alignItems:'baseline',gap:6}}><span style={{fontFamily:'var(--heading)',fontSize:20}}>Dr. Afonso Buss</span><span style={{fontSize:10,letterSpacing:1.5,textTransform:'uppercase',color:'var(--gold)'}}>CRM-SC 5641</span></a>
      <nav style={{display:'flex',alignItems:'center',gap:'1.5rem'}}>
        <div className="dn" style={{display:'flex',gap:'1.5rem'}}>{nav.map((l,i)=><a key={i} href={`#${ids[i]}`} style={{fontSize:13,letterSpacing:0.5,textTransform:'uppercase',color:'var(--text-light)',fontWeight:500}}>{l}</a>)}</div>
        <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{background:'var(--primary)',color:'#fff',padding:'10px 24px',borderRadius:100,fontSize:13,fontWeight:600,textTransform:'uppercase',display:'inline-flex',alignItems:'center',gap:6}}><WhatsappLogo size={16} weight="fill"/>Agendar</a>
        <button className="hm" onClick={()=>setMo(!mo)} style={{display:'none',color:'var(--text)'}}>{mo?<X size={28}/>:<List size={28}/>}</button>
      </nav>
    </motion.header>
    <AnimatePresence>{mo&&<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} style={{position:'fixed',inset:0,top:80,background:'rgba(250,250,250,0.98)',zIndex:999,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'2rem'}}>{nav.map((l,i)=><a key={i} href={`#${ids[i]}`} onClick={()=>setMo(false)} style={{fontFamily:'var(--heading)',fontSize:28}}>{l}</a>)}</motion.div>}</AnimatePresence>

    <section id="hero" style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',position:'relative',overflow:'hidden',background:'linear-gradient(160deg,#fafafa 0%,#e8eef2 40%,#c5d5df 100%)',paddingTop:80}}>
      <div style={{maxWidth:850,margin:'0 auto',padding:'2rem clamp(1.5rem,5vw,3rem)',textAlign:'center',position:'relative',zIndex:1}}>
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.3}} style={{display:'inline-flex',alignItems:'center',gap:8,background:'rgba(255,255,255,0.8)',padding:'8px 20px',borderRadius:100,marginBottom:'1.5rem',border:'1px solid var(--border)'}}>
          <Certificate size={16} weight="duotone" style={{color:'var(--gold)'}}/><span style={{fontSize:12,fontWeight:600,color:'var(--text-light)'}}>SBCP • CRM-SC 5641 • 25+ anos</span></motion.div>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.5}} style={{fontSize:12,letterSpacing:4,textTransform:'uppercase',color:'var(--gold)',marginBottom:'1.5rem',fontWeight:600}}>Cirurgia Plástica</motion.p>
        <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:0.7,duration:1}} style={{fontFamily:'var(--heading)',fontSize:'clamp(2.5rem,6vw,4rem)',fontWeight:400,lineHeight:1.1,marginBottom:'1.5rem'}}>
          Excelência e segurança<br/><em style={{fontStyle:'italic',color:'var(--primary)'}}>em cada procedimento</em></motion.h1>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.2}} style={{fontSize:'clamp(1rem,2vw,1.1rem)',color:'var(--text-light)',maxWidth:520,margin:'0 auto 2.5rem',lineHeight:1.7}}>Mais de 25 anos dedicados à cirurgia plástica com resultados que respeitam a naturalidade.</motion.p>
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.5}} style={{display:'flex',gap:'1rem',justifyContent:'center',flexWrap:'wrap'}}>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{display:'inline-flex',alignItems:'center',gap:10,background:'var(--primary)',color:'#fff',padding:'16px 36px',borderRadius:100,fontSize:14,fontWeight:600,textTransform:'uppercase'}}><WhatsappLogo size={20} weight="fill"/>Agendar Consulta</a>
          <a href="#procs" style={{display:'inline-flex',border:'1.5px solid var(--border)',padding:'16px 36px',borderRadius:100,fontSize:14,fontWeight:500,textTransform:'uppercase'}}>Ver Procedimentos</a>
        </motion.div>
        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2}} style={{display:'flex',justifyContent:'center',gap:'2.5rem',marginTop:'3rem'}}>
          {[{n:'25+',l:'Anos'},{n:'200+',l:'Avaliações'},{n:'4.8',l:'Estrelas'}].map(s=><div key={s.l} style={{textAlign:'center'}}><div style={{fontFamily:'var(--heading)',fontSize:'clamp(1.5rem,3vw,2.5rem)',color:'var(--primary)'}}>{s.n}</div><div style={{fontSize:11,letterSpacing:1.5,textTransform:'uppercase',color:'var(--text-muted)'}}>{s.l}</div></div>)}
        </motion.div>
      </div>
    </section>

    <section id="procs" style={{padding:'clamp(4rem,8vw,8rem) clamp(1.5rem,5vw,3rem)'}}>
      <div style={{maxWidth:'var(--max-w)',margin:'0 auto'}}>
        <div style={{textAlign:'center',marginBottom:'clamp(2.5rem,5vw,4rem)'}}><p style={{fontSize:12,letterSpacing:4,textTransform:'uppercase',color:'var(--gold)',marginBottom:'1rem',fontWeight:600}}>Procedimentos</p><h2 style={{fontFamily:'var(--heading)',fontSize:'clamp(2rem,4vw,3rem)'}}>Especialidades</h2></div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:'1.5rem'}}>
          {procs.map((p,i)=>{const I=im[p.icon];return(<motion.div key={i} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.1}} style={{background:'var(--surface)',borderRadius:20,padding:'clamp(1.5rem,3vw,2rem)',border:'1px solid var(--border)',transition:'transform 0.3s,box-shadow 0.3s'}} onMouseOver={e=>{e.currentTarget.style.transform='translateY(-6px)';e.currentTarget.style.boxShadow='0 16px 40px rgba(26,58,74,0.08)'}} onMouseOut={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='none'}}>
            <div style={{width:52,height:52,borderRadius:14,background:'linear-gradient(135deg,rgba(26,58,74,0.08),rgba(143,168,183,0.06))',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:'1rem'}}><I size={26} weight="duotone" style={{color:'var(--primary)'}}/></div>
            <h3 style={{fontFamily:'var(--heading)',fontSize:'1.2rem',marginBottom:'0.5rem'}}>{p.title}</h3><p style={{fontSize:'0.9rem',lineHeight:1.7,color:'var(--text-light)'}}>{p.desc}</p></motion.div>)})}
        </div>
        <div style={{textAlign:'center',marginTop:'2.5rem'}}><a href={waUrl} target="_blank" rel="noopener noreferrer" style={{display:'inline-flex',alignItems:'center',gap:8,background:'var(--primary)',color:'#fff',padding:'14px 32px',borderRadius:100,fontSize:13,fontWeight:600,textTransform:'uppercase'}}><WhatsappLogo size={16} weight="fill"/>Agendar Consulta</a></div>
      </div>
    </section>

    <section id="creds" style={{padding:'clamp(4rem,8vw,6rem) clamp(1.5rem,5vw,3rem)',background:'linear-gradient(180deg,#eef2f5,var(--bg))'}}>
      <div style={{maxWidth:800,margin:'0 auto',textAlign:'center'}}>
        <p style={{fontSize:12,letterSpacing:4,textTransform:'uppercase',color:'var(--gold)',marginBottom:'1rem',fontWeight:600}}>Credenciais</p>
        <h2 style={{fontFamily:'var(--heading)',fontSize:'clamp(2rem,4vw,2.5rem)',marginBottom:'2rem'}}>Formação e certificações</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:'1rem'}}>
          {[{t:'CRM-SC 5641',d:'Registro Médico'},{t:'SBCP',d:'Sociedade Brasileira de Cirurgia Plástica'},{t:'25+ Anos',d:'Experiência comprovada'},{t:'Baía Sul Medical Center',d:'Infraestrutura de ponta'}].map((c,i)=>(
            <motion.div key={i} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.1}} style={{background:'var(--surface)',borderRadius:16,padding:'1.5rem',border:'1px solid var(--border)'}}>
              <Certificate size={24} weight="duotone" style={{color:'var(--gold)',marginBottom:'0.75rem'}}/><h3 style={{fontFamily:'var(--heading)',fontSize:'1.1rem',marginBottom:'0.25rem'}}>{c.t}</h3><p style={{fontSize:'0.8rem',color:'var(--text-light)'}}>{c.d}</p>
            </motion.div>))}
        </div>
      </div>
    </section>

    <section id="deps" style={{padding:'clamp(4rem,8vw,8rem) clamp(1.5rem,5vw,3rem)'}}>
      <div style={{maxWidth:700,margin:'0 auto',textAlign:'center'}}>
        <p style={{fontSize:12,letterSpacing:4,textTransform:'uppercase',color:'var(--gold)',marginBottom:'1rem',fontWeight:600}}>Depoimentos</p>
        <h2 style={{fontFamily:'var(--heading)',fontSize:'clamp(2rem,4vw,3rem)',marginBottom:'2.5rem'}}>Pacientes satisfeitas</h2>
        <AnimatePresence mode="wait"><motion.div key={cur} initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}} style={{background:'var(--surface)',borderRadius:24,padding:'clamp(2rem,4vw,3rem)',border:'1px solid var(--border)'}}>
          <Quotes size={36} weight="fill" style={{color:'rgba(143,168,183,0.3)',marginBottom:'1rem'}}/><p style={{fontFamily:'var(--heading)',fontSize:'clamp(1.1rem,2.5vw,1.3rem)',fontStyle:'italic',lineHeight:1.7,marginBottom:'1.5rem'}}>"{revs[cur].text}"</p>
          <div style={{display:'flex',gap:2,justifyContent:'center',marginBottom:'0.75rem'}}>{[...Array(5)].map((_,i)=><Star key={i} size={14} weight="fill" style={{color:'var(--gold)'}}/>)}</div><p style={{fontWeight:700}}>{revs[cur].name}</p>
        </motion.div></AnimatePresence>
        <div style={{display:'flex',justifyContent:'center',gap:'1rem',marginTop:'1.5rem'}}>
          <button onClick={()=>setCur(c=>(c-1+revs.length)%revs.length)} style={{width:44,height:44,borderRadius:'50%',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',background:'var(--surface)'}}><CaretLeft size={18} weight="bold"/></button>
          <div style={{display:'flex',alignItems:'center',gap:8}}>{revs.map((_,i)=><button key={i} onClick={()=>setCur(i)} style={{width:cur===i?24:8,height:8,borderRadius:100,background:cur===i?'var(--primary)':'var(--border)',transition:'all 0.3s'}}/>)}</div>
          <button onClick={()=>setCur(c=>(c+1)%revs.length)} style={{width:44,height:44,borderRadius:'50%',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',background:'var(--surface)'}}><CaretRight size={18} weight="bold"/></button>
        </div>
      </div>
    </section>

    <section id="contato" style={{padding:'clamp(4rem,8vw,8rem) clamp(1.5rem,5vw,3rem)',background:'linear-gradient(180deg,var(--bg),#e0e8ed)'}}>
      <div style={{maxWidth:'var(--max-w)',margin:'0 auto'}}>
        <div style={{textAlign:'center',marginBottom:'2rem'}}><p style={{fontSize:12,letterSpacing:4,textTransform:'uppercase',color:'var(--gold)',marginBottom:'1rem',fontWeight:600}}>Contato</p><h2 style={{fontFamily:'var(--heading)',fontSize:'clamp(2rem,4vw,3rem)'}}>Agende sua consulta</h2></div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))',gap:'1.5rem'}}>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{background:'linear-gradient(135deg,#25d366,#128c7e)',borderRadius:20,padding:'2rem',color:'#fff',display:'flex',flexDirection:'column',gap:'1rem',transition:'transform 0.3s'}} onMouseOver={e=>e.currentTarget.style.transform='translateY(-4px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}><WhatsappLogo size={36} weight="fill"/><h3 style={{fontSize:'1.2rem',fontWeight:700}}>WhatsApp</h3><p style={{fontSize:'1rem',fontWeight:700}}>{biz.phone}</p></a>
          <a href={`tel:${biz.phone.replace(/\D/g,'')}`} style={{background:'var(--surface)',borderRadius:20,padding:'2rem',border:'1px solid var(--border)',display:'flex',flexDirection:'column',gap:'1rem'}}><Phone size={36} weight="duotone" style={{color:'var(--primary)'}}/><h3 style={{fontSize:'1.1rem',fontWeight:600}}>Telefone</h3><p style={{fontSize:'1rem',color:'var(--primary)',fontWeight:600}}>{biz.phone}</p></a>
          <div style={{background:'var(--surface)',borderRadius:20,padding:'2rem',border:'1px solid var(--border)',display:'flex',flexDirection:'column',gap:'1rem'}}><MapPin size={36} weight="duotone" style={{color:'var(--primary)'}}/><h3 style={{fontSize:'1.1rem',fontWeight:600}}>Localização</h3><p style={{fontSize:'0.85rem',color:'var(--text-light)',lineHeight:1.6}}>{biz.address}</p></div>
        </div>
      </div>
    </section>

    <footer style={{background:'#1a2430',color:'#fff',padding:'clamp(3rem,6vw,4rem) clamp(1.5rem,5vw,3rem) 2rem'}}>
      <div style={{maxWidth:'var(--max-w)',margin:'0 auto',display:'flex',flexWrap:'wrap',justifyContent:'space-between',alignItems:'center',gap:'1rem'}}>
        <div><p style={{fontFamily:'var(--heading)',fontSize:18,marginBottom:4}}>Dr. Afonso Buss</p><p style={{fontSize:11,opacity:0.5}}>CRM-SC 5641 | Cirurgião Plástico | SBCP</p></div>
        <p style={{fontSize:'0.75rem',opacity:0.4}}>&copy; {new Date().getFullYear()} Dr. Afonso Buss. Todos os direitos reservados.</p>
      </div>
    </footer>

    <motion.a href={waUrl} target="_blank" rel="noopener noreferrer" initial={{scale:0}} animate={{scale:1}} transition={{delay:2,type:'spring'}}
      style={{position:'fixed',bottom:24,right:24,zIndex:900,width:60,height:60,borderRadius:'50%',background:'linear-gradient(135deg,#25d366,#128c7e)',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',boxShadow:'0 4px 20px rgba(37,211,102,0.4)'}}>
      <WhatsappLogo size={32} weight="fill"/>
    </motion.a>
    <style>{`@media(max-width:900px){.dn{display:none!important}.hm{display:block!important}}`}</style>
  </>)
}
