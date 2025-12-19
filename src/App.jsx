{/*}
import './App.css'
import Header from './components/Header'
import Card from './components/Card'
function App() {
  
    return (
    <>
     <Header/>
    <section>
      <Card img="https://tse3.mm.bing.net/th/id/OIP.kFuDZoat2rWhdb4sh0FipwHaHa?w=147&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" movie="Wednesday" rating="5"/>
      <Card img="https://tse1.mm.bing.net/th?id=OIF.O%2fDO4UOYCqSoDJnR7fUYIw&rs=1&pid=ImgDetMain&o=7&rm=3" movie="stranger things" rating="5"/>
      <Card img="https://tse3.mm.bing.net/th/id/OIP.Kg8Wh6pzofYm207EI8O4jQHaEK?w=250&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" movie="alice in borderland " rating="5"/>
      <Card img="https://tse1.mm.bing.net/th/id/OIP.pgxjwyc1PEvMe_OtNU6bHAHaKH?rs=1&pid=ImgDetMain&o=7&rm=3" movie="ratchasan " rating="5"/>
      <Card img="https://tse2.mm.bing.net/th/id/OIP.N45PmSjME2feUFX39Jxs2QHaLQ?w=202&h=308&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" movie="Leo" rating="5"/>

    </section>
    </>

  )
}

export default App*/}




{/*import './App.css'
import { useState,useEffect} from 'react'
function App() {
  
  const [count,setcount]=useState(0)
  const [secondbtn,setSecondbtn] = useState(0)
  const [name,setname]=useState('karthika')

  function handlecount(){
 setcount(count=>count+1)
  }

  function diff(){
    setSecondbtn(secondbtn=>secondbtn-1)
  }

  function magic(){
    setname(name=>"Hi "+name)
  }

    return (
    <>
    <button onClick={handlecount}>Count {count}</button>
    <button onClick={diff}>Count {secondbtn}</button>
    <p onMouseOver={magic}>{name}</p>
    </>

  )
}

export default App
*/}


{/*
import React from 'react'
import { useState, useEffect } from 'react'

function App() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err))
  }, [])

  return (
    <>
      {products.map(p => (
        <div key={p.id}>
          <img height={200} width={200} src={p.image} alt={p.title} />
          <p>{p.title}</p>
          <p>${p.price}</p>
          <p>{p.rating?.rate ?? 'N/A'}</p>
        </div>
      ))}
    </>
  )
}

export default App
// ...existing code...*/}

{/*
import React from 'react'
import { useState, useEffect } from 'react'

function App() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch('http://localhost:3000/products')
      .then(response => response.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err))
  }, [])

  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
        {products.map(p => (
          <div key={p.id} style={{ width: 180, padding: 8, border: "1px solid #eee", borderRadius: 6 }}>
            <img
              height={100}
              width={100}
              src={p.image}
              alt={p.title}
              style={{ objectFit: "contain", display: "block", margin: "0 auto 8px" }}
            />
            
            <p style={{ fontSize: 14, height: 40, overflow: "hidden" }}>{p.title}</p>
            <p style={{ fontWeight: 600 }}>${p.price}</p>
            <p>{p.rating?.rate ?? 'N/A'}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export default App*/}

{/*}
import './App.css'
import Header from './components/Header'
import Card from './components/Card'
function App() {
  
    return (
    <>
     <Header/>
    <section>
      <Card img="https://tse3.mm.bing.net/th/id/OIP.kFuDZoat2rWhdb4sh0FipwHaHa?w=147&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" movie="Wednesday" rating="5"/>
      <Card img="https://tse1.mm.bing.net/th?id=OIF.O%2fDO4UOYCqSoDJnR7fUYIw&rs=1&pid=ImgDetMain&o=7&rm=3" movie="stranger things" rating="5"/>
      <Card img="https://tse3.mm.bing.net/th/id/OIP.Kg8Wh6pzofYm207EI8O4jQHaEK?w=250&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" movie="alice in borderland " rating="5"/>
      <Card img="https://tse1.mm.bing.net/th/id/OIP.pgxjwyc1PEvMe_OtNU6bHAHaKH?rs=1&pid=ImgDetMain&o=7&rm=3" movie="ratchasan " rating="5"/>
      <Card img="https://tse2.mm.bing.net/th/id/OIP.N45PmSjME2feUFX39Jxs2QHaLQ?w=202&h=308&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" movie="Leo" rating="5"/>

    </section>
    </>

  )
}

export default App*/}




{/*import './App.css'
import { useState,useEffect} from 'react'
function App() {
  
  const [count,setcount]=useState(0)
  const [secondbtn,setSecondbtn] = useState(0)
  const [name,setname]=useState('karthika')

  function handlecount(){
 setcount(count=>count+1)
  }

  function diff(){
    setSecondbtn(secondbtn=>secondbtn-1)
  }

  function magic(){
    setname(name=>"Hi "+name)
  }

    return (
    <>
    <button onClick={handlecount}>Count {count}</button>
    <button onClick={diff}>Count {secondbtn}</button>
    <p onMouseOver={magic}>{name}</p>
    </>

  )
}

export default App
*/}


{/*
import React from 'react'
import { useState, useEffect } from 'react'

function App() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err))
  }, [])

  return (
    <>
      {products.map(p => (
        <div key={p.id}>
          <img height={200} width={200} src={p.image} alt={p.title} />
          <p>{p.title}</p>
          <p>${p.price}</p>
          <p>{p.rating?.rate ?? 'N/A'}</p>
        </div>
      ))}
    </>
  )
}

export default App
// ...existing code...*/}

{/*
import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react';

function App() {

  const [Products,setProducts] = useState([]);//initial state
  useEffect(()=>{
  fetch('http://localhost:3000/products')
  .then(response => response.json())
  .then(data => setProducts(data.products));
  },[])
  return (
    <>
    <div style={{display:"flex"}}>
      {

      Products.map((p)=>{
        return <div>
          <img height={200} width={200} src={p.img} alt=''/>
          <p>{p.title}</p>
          <p>{p.price}</p>
          <p>{p.id}</p>
        </div>
      })
     }

    </div>
    </>
  )
}

export default App
// */}
/*import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react';
//<></> ->react fragements
//rfce ->analyse the file name and create a boyler plate for that file name
function App() {

  const [Products,setProducts] = useState([]);//initial state
  useEffect(()=>{
  fetch('http://localhost:3000/products')
  .then(response => response.json())
  .then(data => setProducts(data.products));
  },[])

  //[] in setEffect() - dependency array
  //setProducts takes the data which is passed as an argument and assigns it to Products
  //{}->for rendering
  //whenever fetch() works it makes unlimited api call or unlimited requests leading to crash of that server
  //for style-{{pass a style object(key-value pairs)}}
  return (
    <>
    <div style={{display:"flex"}}>
      {

      Products.map((p)=>{
        return <div>
          <img height={200} width={200} src={p.img} alt=''/>
          <p>{p.title}</p>
          <p>{p.price}</p>
          <p>{p.id}</p>
        </div>
      })
     }

    </div>
    


    </>
  )
}

export default App
*/

import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'

import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import Signup from './pages/Signup'
import Signin from './pages/Signin'

import Cart from "./pages/Cart";





function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
