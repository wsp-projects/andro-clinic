$(document).ready(function(){

//  $( "#book_date" ).datepicker();
//  $( "#book_date" ).datepicker("show");
//  dateFormat: 'dd-mm-yy'; 
 
//  $("#book_date").datepicker({
//     minDate: 0
// });


 $("#book_date").datepicker({defaultDate: new Date()});
//  $("#book_date").datepicker("setDate", new Date(2008,9,03) );
 $("#calenderVs").datepicker({defaultDate: new Date(),
 minDate:new Date(),
     onSelect: function(dateText) {
        getDate(this.value);
    }
 });
        
 //opt in page validation
 $('#opt_in_page_form').validate({ 
        rules: {
            f_name: {
                required: true
            },
             l_name: {
               required: true,
             },
               email: {
                required: true,
                email: true,
            },
        },
         messages: {

              f_name: {
                required: "Please enter first name",
              },
              l_name : {
                required: "Please enter last name",
              },
              email : {
                required: "Please enter email",
                email: "Please enter valid email",
              },
         },
              
    });
    //book time slot validation
    $('#book_time_slot_form').validate({ 
        rules: {
            book_date: {
                required: true
            },
            time_slot: {
                required: true 
            },
            
        },
         messages: {

              book_date: {
                required: "Please enter booking date",
              },
              time_slot: {
                required: "Please select time slot",
              },
         },
              
    });
    

});