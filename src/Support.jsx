import {useState} from "react"
import {z} from 'zod'
function Support() {
 const [email, setemail]= useState('')
 const [password, setpassword]= useState('')

 //create a zod schema
//{
//email:"chrohankumar@gmail.com",
//password:"123456789"
//}

 let userdetails=z.object({
  email:z.email(),
  password:z.string().min(8)
 })

let validated=userdetails.safeParse({
  email:email,
  password:password
})
let errors=validated.success ? {} : z.flattenError(validated.error).fieldErrors
console.log(validated)

 let sendlogindetails=async (e)=>{
  e.preventDefault()
  if(!validated.success) return
  try {
   let response=await fetch('http://localhost:3000/api/login',{
      method:'POST',
      headers:{
        'Content-Type': 'application/json',
      },
      body:JSON.stringify({email,password})
    })

   let finalresponse=await response.json()
   alert(finalresponse.msg)
   localStorage.setItem("token",finalresponse.token)
   console.log(finalresponse)
  } catch (error) {
    console.log(error)
  }
 }
  return (
   <section className="container auth-layout">
     <aside className="auth-aside">
       <p className="eyebrow">Welcome back</p>
       <h1>Continue building your future.</h1>
       <p>Sign in securely to review your portfolio, place orders, and manage your investments.</p>
     </aside>
     <div className="auth-card">
       <div className="auth-title"><h1>Sign in</h1><p>Enter your account details.</p></div>
       <form className="auth-form" onSubmit={sendlogindetails}>
         <div className="field"><label htmlFor="login-email">Email address</label><input id="login-email" onChange={(e)=>{setemail(e.target.value)}} placeholder="you@example.com" type="email" />{email && errors.email && <span className="form-error">{errors.email[0]}</span>}</div>
         <div className="field"><label htmlFor="login-password">Password</label><input id="login-password" onChange={(e)=>{setpassword(e.target.value)}} placeholder="Enter your password" type="password" />{password && errors.password && <span className="form-error">{errors.password[0]}</span>}</div>
         <button className="auth-submit" type="submit">Sign in</button>
       </form>
     </div>
   </section>
  )
}

export default Support