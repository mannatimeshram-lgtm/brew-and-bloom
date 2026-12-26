import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import './contact.css'
import MarkunreadIcon from '@mui/icons-material/Markunread';
import PhoneIcon from '@mui/icons-material/Phone';
import Button from '@mui/material/Button';

const reason = [
  {
    value: 'Ordering related',
    label: 'order',
  },
  {
    value: 'Staff/cafe complaint',
    label: 'Staff/ Cafe Related complaint',
  },
  {
    value: 'Delivery ',
    label: 'Delivery',
  },
  {
    value: 'Other',
    label: 'Other',
  },
];

export default function ContactForm(){
    return(
        <>
        <div className="contact">
            <div className="form">
                <h2>We'd Love to Hear From You</h2>
                <h5>Have a question or just want to say Hello? We're always happpy to connect.</h5>

                <TextField id="outlined-basic" label="First Name" variant="outlined" required /> &nbsp;&nbsp;
                <TextField id="outlined-basic" label="Last Name" variant="outlined" required />&nbsp;
                <br></br><br></br>
                 <TextField id="outlined-basic" label="Email" placeholder="coffee@example.com" cols={20} variant="outlined" required /> &nbsp;&nbsp;

                 <TextField
          id="outlined-select-reason"
          select
          label="Select"
          defaultValue="Ordering related"
          helperText="Please select your reason"
        >
          {reason.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
  <br></br><br></br>
        <label htmlFor="message">Message</label>
         <br></br>
       <TextField
          id="outlined-multiline-static"
          label="Message"
          multiline
          placeholder='Type your message...'
          rows={4}
          
        />
 <br></br><br></br>
        <Button variant="contained" color='#30231d'>
        Send
      </Button>

            </div>
            <div className="location">
              <h2>Contact Us</h2>
               <div className="phone">
                <PhoneIcon/> | 91+ 1234560789
               </div>
               <div className="msg">
                <MarkunreadIcon/> brew&blend@co.com
               </div>
               <div className="map-container">
                <h2>Find us</h2>
                <iframe title="Brew & Bloom"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14885.945904237387!2d79.08704839646815!3d21.133029867753713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c149c499b3d5%3A0x4d438919655b395!2sTimezone%20VR%20Mall%20Nagpur!5e0!3m2!1sen!2sin!4v1797325980700!5m2!1sen!2sin" width="100%" height="250" style={{border:"0"}} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
               </div>
            </div>
        </div>
        </>
    )
}