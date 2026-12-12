import { useForm, useWatch } from 'react-hook-form';
export default function Signup() {

  const { register, handleSubmit, control, formState: { errors } } = useForm();
  const onSubmit = registration
  const username = useWatch({ control, name: "username", defaultValue: "" });
  const password = useWatch({ control, name: "password", defaultValue: "" });
  const email = useWatch({ control, name: "email", defaultValue: "" });
  const role = useWatch({ control, name: "role", defaultValue: "" });


//make a post request

async function registration(){
try {
 let response=await fetch('http://localhost:3000/api/register',{
    method:'POST',
    headers:{
          'Content-Type': 'application/json',
    },
    body:JSON.stringify({username,password,email,role})
  })
  let finalreponse=await response.json()
  console.log(finalreponse)
  alert(finalreponse.msg)
} catch (error) {
  console.log(error)
}
}







  
  return (
    <section className="container auth-layout">
      <aside className="auth-aside">
        <p className="eyebrow">Join Orbit</p>
        <h1>Your investing journey starts here.</h1>
        <p>Create your account to explore a clearer, simpler way to manage and grow your portfolio.</p>
        <div className="auth-aside-list">
          <span>Simple account setup</span>
          <span>Powerful investment tools</span>
          <span>Support when you need it</span>
        </div>
      </aside>
      <div className="auth-card">
        <div className="auth-title"><h1>Create account</h1><p>Get started in a few easy steps.</p></div>
        <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="field"><label htmlFor="username">Username</label><input id="username" type="text" placeholder="Choose a username" {...register("username", {required: true, maxLength: 100, })} />{errors.username && <span className="form-error">Username is required</span>}</div>
          <div className="field"><label htmlFor="email">Email address</label><input id="email" type="email" placeholder="you@example.com" {...register("email", {required: true, pattern: /^\S+@\S+$/i})} />{errors.email && <span className="form-error">Enter a valid email</span>}</div>
          <div className="field"><label htmlFor="password">Password</label><input id="password" type="password" placeholder="At least 8 characters" {...register("password", {required: true, minLength: 8})} />{errors.password && <span className="form-error">Password must be at least 8 characters</span>}</div>
          <div className="field"><label htmlFor="role">Account type</label><select id="role" {...register("role", { required: true })}><option value="seller">Seller</option><option value="buyer">Buyer</option><option value="admin">Admin</option></select></div>
          <button className="auth-submit" type="submit">Create account</button>
        </form>
      </div>
    </section>
  );
}