const SUPABASE_URL = "https://vafuxiukukgolkqidpjf.supabase.co";

const SUPABASE_KEY = "sb_publishable_IIutMqD5bwGhHh72Ci0iPg_T3p9AJ-B";




if (!window.supabase) {

    console.error(
        "Supabase library was not loaded."
    );

} else {

    console.log(
        "Supabase library loaded successfully."
    );

}



const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);




const contactForm =
    document.querySelector(".contact-form");


const nameInput =
    document.getElementById("contact-name");


const emailInput =
    document.getElementById("contact-email");


const messageInput =
    document.getElementById("contact-message");


const contactStatus =
    document.getElementById("contact-status");




if (!contactForm) {

    console.error(
        "Contact form was not found."
    );

} else {

    console.log(
        "Contact form found."
    );

}


contactForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();


        

        const name =
            nameInput.value.trim();


        const email =
            emailInput.value.trim();


        const message =
            messageInput.value.trim();


        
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



        const { error } =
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
                "Supabase error:",
                error
            );


            contactStatus.textContent =
                "Failed to send message.";


            submitButton.disabled = false;

            submitButton.textContent =
                "Submit";


            return;
        }


        

        contactStatus.textContent =
            "Message sent successfully!";


        contactForm.reset();


        submitButton.disabled = false;

        submitButton.textContent =
            "Submit";

    }
);