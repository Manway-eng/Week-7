// WEEK 7 - LOOPS
// codeshare: https://codeshare.io/2j633B

zooVendor= ['Dunkin Donutes', 'Chipotle', 'Burger King', 'Panda Express', 'McDonalds'];



 exhibit1 = {
  species: 'lion',
  maintenanceDays: ['Monday', 'Wednesday', 'Friday'],
  animals: [{
    gender: 'female',
    uniqueIdentifiers: 'shaggy mane'
  },
{ gender:'male',
  uniqueIdentifiers: 'scar on left eye'
}]
}
 exhibit2 = {
  species: 'bear',
  maintenanceDays: ['Tuesday', 'Wednesday', 'Saturday'],
  animals: [{
    gender: 'female',
    uniqueIdentifiers: 'patch of fur missing on right leg'
  },
{ gender:'male',
  uniqueIdentifiers: 'ear has bite marks'
}]
}
 exhibit3 = {
  species: 'penguin',
  maintenanceDays: ['Tuesday', 'Thursday', 'Friday'],
  animals: [{
    gender: 'female',
    uniqueIdentifiers: 'star shaped marking on chest'
  },
{ gender:'male',
  uniqueIdentifiers: 'stripped beak'
}]
}
zooExhibits= [exhibit1, exhibit2, exhibit3];

for (let i= 0; i < zooVendor.length; i++) {
  console.log(zooVendor[i]);
}

function countDown(num) {
  var count= num;
  do {
    console.log("Count Down ..."+count);
    count--;
  }while (count > 0);

}

countDown(5);

for (var exhibit of zooExhibits) {
  console.log(`The species exhibit currently contains ${exhibit.animals.length} animals. The exhibit will be closed on the following days: ${exhibit.maintenanceDays} from 10am to noon. The exhibit includes `);
  for (var animal of exhibit.animals) {
    console.log(`a ${animal.gender} species which can be identified by its ${animal.uniqueIdentifiers}.`);
  }
}


