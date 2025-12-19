import React from 'react';
import { Formik,useFormik} from 'formik';
import validations from "./validations";
import "./styles.css";

function Contact() {
  const {handleSubmit,handleChange,handleBlur,values,isSubmitting,errors,touched}=useFormik({initialValues:{
        firstName: '',
        lastName: '',
        email: '',
        message: '',
      },
      onSubmit:async (values,bag) => {
        await new Promise((r)=>setTimeout(r,1000));
        if(values.email==="test@test.com"){
          return bag.setErrors({email: "Bu mail adresi zaten kullanılıyor.",
            message: "Lütfen geçersiz karakterler kullanmayınız.",
          });
        }
        console.log(values);
        //console.log(bag);
        bag.resetForm();
      },
      validationSchema: validations,
    })
   // console.log(touched);
  return (
    <div>
      <h2>Contact</h2>
      <form onSubmit={handleSubmit} className='form'>
        <div>
          <label htmlFor="firstName">First Name</label>
        <input 
         id="firstName"
         name="firstName"
          placeholder="Jane"
         value={values.firstName}
          disabled={isSubmitting}
          onChange={handleChange("firstName")}
          onBlur={handleBlur("firstName")}/>
          {errors.firstName && touched.firstName && <div className="error">{errors.firstName}</div>}
        </div>
        <div>
           <label htmlFor="lastName">Last Name</label>
        <input id="lastName"
         name="lastName"
          placeholder="Doe"
          value={values.lastName}
        disabled={isSubmitting}
         onChange={handleChange("lastName")}
         onBlur={handleBlur("lastName")}/>
        {errors.lastName && touched.lastName && <div className="error">{errors.lastName}</div>}
        </div>
        <div>
           <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          placeholder="jane@acme.com"
           value={values.email}
          type="email"
          disabled={isSubmitting}
          onChange={handleChange("email")}
          onBlur={handleBlur("email")}
        />
         {errors.email && touched.email && <div className="error">{errors.email}</div>}
        </div>
        <div>
          <label htmlFor="message">Message</label>
        <input
          id="message"
          name="message"
          placeholder="Your message..."
           value={values.message}
           disabled={isSubmitting}
          onChange={handleChange("message")}
          onBlur={handleBlur("message")}
        />
         {errors.message && touched.message && <div className="error">{errors.message}</div>}
        </div>
        <button type="submit" disabled={isSubmitting}>Submit</button>
      </form>
    
    </div>
  )
}

export default Contact;
