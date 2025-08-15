let name;
let number;
let check = Number(prompt('premi 1 se vuoi eliminare o aggiungere un contatto, \n premi 2 se vuoi midificare un contatto'))

let rubrica = {
    listacontatti: [
{name: 'anna', number: 1234567890},
{name: 'davide', number: 345678912},
{name: 'walta', number: 1200567890},

    ],

showAllContacts: function(){
    this.listacontatti.forEach(contatto => {
        console.log(`${contatto.name}, Numero: ${contatto.number}`);
    })
},

showALLcontacts: function(nome){
let contatto = this.listacontatti.find(contatto => contatto.name == nome)


if (contatto){
    console.log(`CONTATTO TROVATO - ${contatto.name}: ${contatto.number}`);
}else{
    console.log(`CONTATTO NON TROVATO`);

}

},

removeAddContattos: function(nome, numero){
    let contatto = this.listacontatti.find(contatto => contatto.name == nome)
    let index = this.listacontatti.indexOf(contatto)
    if (contatto){
        this.listacontatti.splice(index, 1)
        console.log('CONTATTO ELIMINATO');
    }else{
        this.listacontatti.push({name: nome, number: numero})
console.log('CONTATTO AGGIUNTO');

    }

    },

editContact: function(nome, newNumber){
    let contatto = this.listacontatti.find(contatto => contatto.name == nome)
    if (contatto){
        console.log('CONTATTO MODIFICATO');
        contatto.number = newNumber
    }else{
        console.log('CONTATTO NON TROVATO');

    }

}

}


rubrica.showAllContacts('name')




switch (check) {
    case 1:
        name = prompt('inscerisci il nome del contatto')
        number = prompt('inscerisci il numrero del contatto')
        rubrica.removeAddContattos(name, number)
        break;
        case 2:
     name = prompt('inscerisci il nome del contatto')
        number = prompt('inscerisci il numrero del contatto')
        rubrica.editContact(name, number)
        break;
}

rubrica.showALLcontacts()