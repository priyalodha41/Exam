
let form=document.getElementById("input-form");


document.addEventListener("DOMContentLoaded",function(){
    
    
    
    form.addEventListener("submit",function(e){
        
        e.preventDefault();
        
        let title=document.getElementById("title").value;
        let ingredients =document.getElementById("ingredients").value;
        let instructions=document.getElementById("instructions").value;
        let cuisine=document.getElementById("cuisine").value;
            let allrecipes= JSON.parse(localStorage.getItem("AllRecipes")) || [];

            let recipes={
                title,
                ingredients,
                instructions,
                cuisine,
            };
            
            allrecipes.push(recipes);
            localStorage.setItem("AllRecipes",JSON.stringify(allrecipes));
            form.submit();
    })


    
})

