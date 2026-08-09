const SUPABASE_URL = "vafuxiukukgolkqidpjf";

const SUPABASE_KEY = "sb_publishable_IIutMqD5bwGhHh72Ci0iPg_T3p9AJ-B";



const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);




const contactForm = document.querySelector(".contact-form");

const nameInput = document.getElementById("contact-name");

const emailInput = document.getElementById("contact-email");

const messageInput = document.getElementById("contact-message");

const contactStatus = document.getElementById("contact-status");





if (
    contactForm &&
    nameInput &&
    emailInput &&
    messageInput &&
    contactStatus
) {


    
    // FORM SUBMIT
  

    contactForm.addEventListener(
        "submit",
        async function (event) {

            // Stop normal form submission

            event.preventDefault();



            
            

            const name = nameInput.value.trim();

            const email = emailInput.value.trim();

            const message = messageInput.value.trim();



            
            
            

            if (name === "") {

                contactStatus.textContent =
                    "Please enter your name.";

                nameInput.focus();

                return;
            }



            if (email === "") {

                contactStatus.textContent =
                    "Please enter your email.";

                emailInput.focus();

                return;
            }



            if (!emailInput.checkValidity()) {

                contactStatus.textContent =
                    "Please enter a valid email address.";

                emailInput.focus();

                return;
            }



            if (message === "") {

                contactStatus.textContent =
                    "Please enter your message.";

                messageInput.focus();

                return;
            }



            
            

            contactStatus.textContent =
                "Sending message...";



            

            const submitButton =
                contactForm.querySelector("button");

            submitButton.disabled = true;

            submitButton.textContent =
                "Sending...";



            
        
            

            const { data, error } =
                await supabaseClient
                    .from("messages")
                    .insert([
                        {
                            name: name,
                            email: email,
                            message: message
                        }
                    ]);



           

            if (error) {

                console.error(
                    "Supabase Error:",
                    error
                );


                contactStatus.textContent =
                    "Message could not be sent. Please try again.";


                submitButton.disabled = false;

                submitButton.textContent =
                    "Submit";


                return;
            }



            
            

            console.log(
                "Message successfully sent:",
                data
            );


            contactStatus.textContent =
                "Message sent successfully!";


           

            contactForm.reset();


           
            submitButton.disabled = false;

            submitButton.textContent =
                "Submit";


        }
    );

}