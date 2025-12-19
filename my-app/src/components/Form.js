import React,{useState} from 'react'

function Form() {
    //const[name,setName]=useState("Beyza");
    //const[surname,setSurname]=useState("Yolalan");
    //const [gender,setGender]=useState("1");
    const [form,setForm]=useState({name: "", surname: "",gender: "0"});
    const handleChange= (e)=>{
      setForm((prev)=>({...prev,[e.target.name]:e.target.value}))
    }
  
  return (
    <div>
      <div>
        <div>İsim</div>
        <input placeholder='İsim' name="name" value={form.name} onChange={handleChange}/> 
        <input placeholder='Soyisim' name="surname" value={form.surname} onChange={handleChange}/>
      </div>
      <div>{form.name} {form.surname}</div>
      <br/>
      <div>
        <div>Cinsiyet</div>
        <select value={form.gender}  onChange={handleChange} name="gender">
            <option value="0">
                Erkek
            </option>
            <option value="1">
                Kadın
            </option>
        </select>
      </div>
      <hr/>
      <div>
        İsim:
        <strong>
            {form.name} {form.surname}
        </strong>
      </div>
       <div>
        Cinsiyet:
        <strong>
            {form.gender==0 ? "Erkek" : "Kadın"}
        </strong>
      </div>
    </div>
  )
}

export default Form
