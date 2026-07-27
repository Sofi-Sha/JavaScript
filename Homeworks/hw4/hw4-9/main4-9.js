function foobar (users){
     for (const user of users){
         document.write (`<div>${user.id} ${user.name} ${user.age}</div>`)
     }
}

foobar([
    {id: 1, name: 'John', age: 15},
          {id: 2, name: 'Jane', age: 16},
          {id: 3, name: 'Jina', age: 17},
    ]
);
