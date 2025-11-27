import React from 'react'

const Contact = () => {
  return (
    <div> 
      <a name="Contacts"></a>
        <div className="Contact">
            <h1 id='Contact-text'>Contact</h1>
            <div className="send">
              <div className='message1'>
                 <div>
                   <input type="text" placeholder='Full Name'/>
                 </div>
                 <div>
                  <input type="text" placeholder='Email Address'/>
                 </div>
              </div>
                <div className='message2'>
                 <div>
                   <input type="text" placeholder='Phone Number'/>
                 </div>
                 <div>
                  <input type="text" placeholder='Email Subject'/>
                 </div>
                </div>
            </div>
            <div className="Your-message">
               <input id='Message' type="text" placeholder='Your Message' />
               <button>Send Message</button>
            </div>
        </div>
    </div>
  )
}

export default Contact