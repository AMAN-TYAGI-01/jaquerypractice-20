$(document).ready(function(){
    $('#btn').click(function(){
        $('#demo').hide()

    });

    $('#btn1').click(function(){
        $('#demo1').show(2000)
    });

    $('#btn2').click(function(){
        $('#demo2').toggle(3333) 
    })

    $('#btn3').click(function(){
        $('#demo3').fadeIn(2000)
    })

    $('#btn4').click(function(){
        $('#demo4').fadeOut(2000)
    })

    $('#btn5').click(function(){
        $('#demo5').fadeToggle(1209)
    })

    //  $('#btn6').click(function(){
    //     $('#demo6').fadeTo(2000,0.5)
    // })


    $('#btn6').click(function(){
        $('#demo6').fadeTo(2000,0 ,function(){
            $('#demo6').fadeTo(2000,1)
        })
    })


})

