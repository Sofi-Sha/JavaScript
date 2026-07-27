function foobar (array){
    document.write ('<ul>')
       for (const item of array){
           document.write (`<li>${item}</li>`)
       }
    document.write ('</ul>')
}

foobar ([1, 2, 3, 4, 'hello', false, 346])
