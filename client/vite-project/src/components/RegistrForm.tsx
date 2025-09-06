import {Formik, Form, Field, ErrorMessage} from 'formik'
import {useAppDispatch} from '../store/StoreConfig'
import {registrThunk} from '../store/authSlice'

type formType = {
    email: string,
    password: string
}
type propsType = {
    func: (set: boolean) => void
}

const RegistrForm = (props: propsType) => {
    const dispatch = useAppDispatch()
    const initialValues: formType = {email: '', password: ''}

    return (
        <div>

            <Formik
            initialValues={initialValues}
            validate={values => {
                let errors: Record<string, string> = {};
                Object.entries(values).forEach(([key, value]) => {
                    if(!value) {errors[key] = `${value} is required`}
                });
                return errors
            }}
            onSubmit={async (values, {setSubmitting}) => {
                await dispatch(registrThunk(values))
                setSubmitting(false)
            }}
            >
                {({isSubmitting}) => (
                    <Form>
                        <Field type="email" name='email' placeholder='email' />
                        <ErrorMessage name='email' component='div' />

                        <Field type="password" name='password' placeholder='password' />
                        <ErrorMessage name='password' component='div' />
                        
                        <button type='submit' disabled={isSubmitting}>
                            Submit
                        </button>
                    </Form>
                )}
            </Formik>
            
            <button onClick={() => props.func(true)}>have account?</button>
        </div>
    )
}

export default RegistrForm