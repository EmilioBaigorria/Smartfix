import { CopyField } from '../../ui/CopyField/CopyField'
import { Field, Formik } from 'formik';


export const Contacto = () => {

  return (
    <div className="w-full h-fit min-h-screen font-inter">
      <div className='flex justify-center items-center w-full h-30 bg-light-header'>
        <p className='w-fit text-2xl'> 
          Contactanos por algunos de los siguientes medios
        </p>
      </div>
      <div className="w-full h-fit flex flex-col gap-3">{/*Contacto*/}
        <div
          className="gap-10 relative min-h-75 h-fit w-full flex flex-col justify-center items-center text-white"
        >
          <div className='flex flex-row gap-2'>
            <CopyField label='Numero de contacto' text='+55 263 4556677' />
            <CopyField label='Email de contacto' text='example@gmail.com' />
          </div>
          <div className="flex flex-col md:flex-row gap-5">
            <a
              href=""
              className="flex flex-col justify-center items-center gap-1">
              <img className="w-22" src="/facebook-logo-white.svg" />
              <p>Nombre de la cuenta</p>
            </a>
            <a
              href=""
              className="flex flex-col justify-center items-center gap-1">
              <img className="w-22" src="/instagram-logo-white.svg" />
              <p>Nombre de la cuenta</p>
            </a>
            <a
              href=""
              className="flex flex-col justify-center items-center gap-1">
              <img className="w-22" src="/x_twitter_white.svg" />
              <p>Nombre de la cuenta</p>
            </a>
          </div>
        </div>
      </div>
      <div className='flex justify-center items-center w-full h-30 bg-light-header'>
        <p className='w-fit text-2xl'> 
          O enviandos un mensaje directo a Whatsapp
        </p>
      </div>  
      <div className='w-full flex justify-center'>{/*Mensaje directo*/}
        <Formik
          initialValues={
            {
              name: '',
              locality: '',
              deviceType: '',
              serviceType: '',
            }
          }
          onSubmit={(values, { setSubmitting }) => {
          }}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit,
            isSubmitting,
          }) => (
            <form className='w-8/12 flex flex-col items-center gap-2' onSubmit={handleSubmit}>
              <div>
                <p>Nombre:</p>
                <input
                  className='bg-white input input-neutral text-black w-70'
                  name="name"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.name}
                />
                {errors.name && touched.name && errors.name}
              </div>
              <div>
                <p>Tipo de dispositivo:</p>
                <Field
                  className='bg-white input input-neutral text-black w-70'
                  as="select"
                  name="deviceType"
                >
                  <option value=""></option>
                  <option value="Limpieza">Notebook</option>
                  <option value="Reparacion">Computadora de escritorio</option>
                  <option value="Instalacion de componentes">Computadora AllInOne</option>
                </Field>
                {errors.deviceType && touched.deviceType && errors.deviceType}
              </div>
              <div>
                <p>Tipo de servicio:</p>
                <Field
                  className='bg-white input input-neutral text-black w-70'
                  as="select"
                  name="serviceType"
                >
                  <option value=""></option>
                  <option value="Limpieza">Limpieza</option>
                  <option value="Reparacion">Reparacion</option>
                  <option value="Instalacion de componentes">Instalacion de componentes</option>
                </Field>
                {errors.serviceType && touched.serviceType && errors.serviceType}
              </div>
              <div>
                <p>Localidad:</p>
                <Field
                  className='bg-white input input-neutral text-black w-70'
                  as="select"
                  name="locality"
                >
                  <option value=""></option>
                  <option value="Guamayen">Guamayen</option>
                  <option value="Mendoza Ciudad">Mendoza Ciudad</option>
                  <option value="San Martin">San Martin</option>
                </Field>
                {errors.locality && touched.locality && errors.locality}
              </div>
              <a className='btn bg-white text-black' type="submit" href={`https://wa.me/5492612343488?text=Hola, mi nombre es ${values.name} necesito un servicio del tipo ${values.serviceType} mi dispositivo es ${values.deviceType} , soy de ${values.locality}`}>Enviar mensaje <img className='w-6 h-6' src='public/Digital_Glyph_Green_RGB_2026.svg' /></a>
            </form>
          )}
        </Formik>
      </div>
    </div>
  )
}

