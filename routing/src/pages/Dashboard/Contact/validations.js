import { object, string } from 'yup';
const required_message="Bu alan zorunludur."

const contactSchema = object({
  firstName: string().required(required_message),
  lastName: string().required(),
  email:string().email("Geçerli bir e-mail adresi belirtin.").required(),
  message:string().min(5).required(),
});
export default contactSchema;