//const btn = document.querySelector('.talk');
//const content = document.querySelector('.content');

const form = document.getElementById("chat-form");
const input = document.getElementById("chat-input");
const messages = document.getElementById("chat-messages");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const message = input.value;
  input.value = "";

  messages.innerHTML += `<div class="message user-message">
  <img src="./icons/user.png" alt="user icon"> <span>${message}</span>
  </div>`;

  if(message.includes('hey') || message.includes('hello')) {
  const chatbotResponse = "hello";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('What is the capital of France')) {
  const chatbotResponse = "Paris";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('Which planet is known as the Red Planet')) {
  const chatbotResponse = "Mars";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('Who wrote the play Romeo and Juliet')) {
  const chatbotResponse = "William Shakespeare";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('Which country is famous for the Great Wall')) {
  const chatbotResponse = "China";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('What is the largest ocean on Earth')) {
  const chatbotResponse = "The Pacific Ocean";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('What is the longest river in the world')) {
  const chatbotResponse = "The Nile River (though some argue the Amazon River)";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('Which element has the chemical symbol O')) {
  const chatbotResponse = "Oxygen";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('Who was the first person to walk on the moon')) {
  const chatbotResponse = "Neil Armstrong";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('What is the largest desert in the world')) {
  const chatbotResponse = "The Antarctic Desert (if considering cold deserts; the Sahara Desert is the largest hot desert)";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('Which city is known as the City of Canals')) {
  const chatbotResponse = "Venice";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('What is the smallest country in the world by land area')) {
  const chatbotResponse = "Vatican City";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('Who painted the Mona Lisa')) {
  const chatbotResponse = "Leonardo da Vinci";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('Which famous ship sank on its maiden voyage in 1912')) {
  const chatbotResponse = "The Titanic";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('What is the capital of Japan')) {
  const chatbotResponse = "Tokyo";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('Which continent is known as the Dark Continent')) {
  const chatbotResponse = "Africa";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('What is the capital of the United Kingdom')) {
  const chatbotResponse = "London";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('Which country is known for having kangaroos')) {
  const chatbotResponse = "Australia";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('Which famous landmark is located in Paris')) {
  const chatbotResponse = "The Eiffel Tower";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('What is the largest island in the world')) {
  const chatbotResponse = "Greenland";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('Which U.S. state is known as the Sunshine State')) {
  const chatbotResponse = "Florida";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('What is the capital of India')) {
  const chatbotResponse = "New Delhi";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('Who is the current Prime Minister of India')) {
  const chatbotResponse = "Narendra Modi";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('Who heads the RBI')) {
  const chatbotResponse = "Reserve Bank of India ";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('Who created Bitcoin')) {
  const chatbotResponse = "Satoshi Nakamoto (pseudonym)";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('What is the currency of India')) {
  const chatbotResponse = "Indian Rupee (INR)";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('Who is the current President of India')) {
  const chatbotResponse = "Draupadi Murmu";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('When was India’s Independence Day')) {
  const chatbotResponse = "15th August";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('Where is India’s Silicon Valley located')) {
  const chatbotResponse = "Bangalore";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('India’s space agency acronym')) {
  const chatbotResponse = "The Indian Space Research Organisation (ISRO)";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('Premier tech institute in India')) {
  const chatbotResponse = "Indian Institute of Technology (IIT)";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('What is the national bird of India')) {
  const chatbotResponse = "Indian Peacock";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('What is the national flower of India')) {
  const chatbotResponse = "Lotus";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('What is the national language of India')) {
  const chatbotResponse = "Hindi";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('What is the national sport of India')) {
  const chatbotResponse = "Hockey";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('What is the national anthem of India')) {
  const chatbotResponse = "Jana Gana Mana";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('What is the national flag of India')) {
  const chatbotResponse = "Tiranga or Tricolor";
  messages.innerHTML += `<div class="message bot-message">
  <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
  </div>`;
  }
  else if(message.includes('program to check number is greater or smaller')) {
    const chatbotResponse = "main(){int a, b;<br>printf(&#10077\nEnter values for a and b :&#10078);<br>scanf(&#10077%d%d&#10078, &a,&b);<br>if(a>b)<br>{printf(&#10077\na is greater than b&#10078);<br>}<br>else<br>{printf(&#10077\na is less than or equal to b:&#10078);<br>}}";
    messages.innerHTML += `<div class="message bot-message">
    <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
    </div>`;
    }
    else if(message.includes('Program to find whether the input number is odd or even')) {
    const chatbotResponse = "void main()<br>{int num;<br>printf(&#10077\nEnter any number:&#10078);<br>scanf(&#10077%d&#10078, &num);<br>if(num % 2 ==0)<br>{printf(&#10077\nThe number is even&#10078);<br>}<br>else<br>{printf(&#10077\nThe number is odd&#10078);<br>}<br>printf(&#10077\nEnd of example&#10078);<br>}";
    messages.innerHTML += `<div class="message bot-message">
    <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
    </div>`;
    }
    else if(message.includes('Program to print 1 to 10 numbers in while loop')) {
    const chatbotResponse = "void main(){<br>int i=1;<br>while(i<=10){<br>printf(&#10077\n%d&#10078,i);<br>i++;<br>}}";
    messages.innerHTML += `<div class="message bot-message">
    <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
    </div>`;
    }
    else if(message.includes('Program to print 1 to 10 numbers in reverse order using while loop')) {
    const chatbotResponse = "void main(){<br>int i=10;<br>while(i>=1){<br>printf(&#10077\n %d&#10078,i);<br>i--;<br>}}";
    messages.innerHTML += `<div class="message bot-message">
    <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
    </div>`;
    }
    else if(message.includes('Program to display even numbers between 1 to 100')) {
    const chatbotResponse = "void main(){<br>int i;<br>for(i=1;i<=100;i++){<br>if(i%2==0){<br>printf(&#10077%d\n&#10078,i);<br>}}}";
    messages.innerHTML += `<div class="message bot-message">
    <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
    </div>`;
    }
    else if(message.includes('Program to display odd numbers between 1 to 100')) {
    const chatbotResponse = "void main(){<br>int i;<br>for (i=1;i<=100;i++){<br>if(i%2==1){<br>printf(&#10077%d\n&#10078,i);<br>}}}";
    messages.innerHTML += `<div class="message bot-message">
    <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
    </div>`;
    }
    else if(message.includes('Program to calculate the sum of first ten numbers')) {
    const chatbotResponse = "void main(){<br>int i, sum;<br>sum = 0;<br>i = 1;<br>while(i<=10){<br>sum = sum + i;<br>i = i ++;<br>}<br>printf(&#10077\n The sum is %d&#10078, sum);<br>}";
    messages.innerHTML += `<div class="message bot-message">
    <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
    </div>`;
    }
    else if(message.includes('Program to find whether number is prime or not')) {
    const chatbotResponse = "void  main(){<br>int i, num, temp = 0;<br>printf(&#10077Enter any numb to Check for Prime: &#10078);<br>scanf(&#10077%d&#10078, &num);<br>for (i = 2; i <= num / 2; i++){<br>if (num % i == 0){<br>temp++;<br>break;<br>}<br>}<br>if(temp == 0 && num != 1){<br>printf(&#10077%d is a Prime number&#10078, num);<br>}<br>else{<br>printf(&#10077%d is not a Prime number&#10078, num);<br>}}";
    messages.innerHTML += `<div class="message bot-message">
    <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
    </div>`;
    }
    else if(message.includes('Program to find the factorial of 1 to n numbers')) {
    const chatbotResponse = "void main(){<br>int i, number, factorial = 1;<br>printf(&#10077Enter a number: &#10078);<br>scanf(&#10077%d&#10078,&number);<br>for(i=1; i<=number; i++){<br>factorial = factorial * i;<br>}<br>printf(&#10077Factorial of %d is: %d&#10078,number, factorial);<br>}";
    messages.innerHTML += `<div class="message bot-message">
    <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
    </div>`;
    }
    else if(message.includes('Program to take input as a number and reverse it')) {
    const chatbotResponse = " void main(){<br>int n, reverse=0, rem;<br>printf(&#10077Enter a number: &#10078);<br>scanf(&#10077%d&#10078, &n);<br>while(n!=0){<br>rem=n%10;<br>reverse=reverse*10+rem;<br>n/=10;<br>}<br>printf(&#10077Reversed Number: %d&#10078,reverse);<br>}";
    messages.innerHTML += `<div class="message bot-message">
    <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
    </div>`;
    }
    else if(message.includes('Program to take input as number and calculate the sum of digit')) {
    const chatbotResponse = " void main(){<br>int n,sum=0,rem;<br>printf(&#10077Enter a number:&#10078);<br>scanf(&#10077%d&#10078,&n);<br>while(n>0){<br>rem=n%10;<br>sum=sum+m;<br>n=n/10;<br>}<br>printf(&#10077Sum is=%d&#10078,sum);<br>}";
    messages.innerHTML += `<div class="message bot-message">
    <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
    </div>`;
    }
    else if(message.includes('Program to check whether the number is palindrome or not')) {
    const chatbotResponse = "void main(){<br>int n,r,sum=0,temp;<br>printf(&#10077enter the number=&#10078);<br>scanf(&#10077%d&#10078,&n);temp=n;<br>while(n>0){<br>r=n%10;<br>sum=(sum*10)+r;<br>n=n/10;<br>}<br>if(temp==sum){<br>printf(&#10077palindrome number &#10078);<br>}<br>else{<br>printf(&#10077not palindrome&#10078);<br>}<br>}";
    messages.innerHTML += `<div class="message bot-message">
    <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
    </div>`;
    }
    else if(message.includes('Program to count number of digit in entered number')) {
    const chatbotResponse = "void main(){<br>int n,rem;<br>int count=0;<br>printf(&#10077Enter a number&#10078);<br>scanf(&#10077%d&#10078,&n);<br>while(n!=0){<br>rem=n%10;<br>count++;<br>n=n/10;<br>}<br>printf(&#10077\nThe number of digits in an integer is : %d&#10078,count);<br>}";
    messages.innerHTML += `<div class="message bot-message">
    <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
    </div>`;
    }
    else if(message.includes('Program to print the Fibonacci series')) {
    const chatbotResponse = "void main(){<br>int n1=0,n2=1,n3,i,number;<br>printf(&#10077Enter the number of elements:&#10078);<br>scanf(&#10077%d&#10078,&number);<br>printf(&#10077\n%d %d&#10078,n1,n2);<br>for(i=2;i<number;++i){<br>n3=n1+n2;<br>printf(&#10077%d&#10078,n3);<br>n1=n2;<br>n2=n3;<br>}<br>}";
    messages.innerHTML += `<div class="message bot-message">
    <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
    </div>`;
    }
    else if(message.includes('Program to find the sum and average of numbers in array')) {
    const chatbotResponse = "void main(){<br>int num[5],i;<br>int sum=0;<br>float avg;<br>printf(&#10077Enter 5 numbers&#10078);<br>for(i =0; i< 5;i++){<br>scanf(&#10077%d&#10078, &num[i]);<br>}<br>for(i=0; i< 5; i++){<br>sum = sum + num[i];<br>}<br>printf(&#10077Sum of 5 numbers is %d&#10078,sum);<br>avg = sum/5;<br>printf(&#10077The average of numbers is %f&#10078, avg);<br>}";
    messages.innerHTML += `<div class="message bot-message">
    <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
    </div>`;
    }
    else if(message.includes('Program to find the smallest number in an array')) {
    const chatbotResponse = "void main(){<br>int i,min,a[5];<br>printf(&#10077Enter Array elements \n&#10078);<br>for(i=0;i<5;i++){<br>scanf(&#10077%d&#10078,&a[i]);<br>}<br>min=a[0];<br>for(i=1;i<5;i++){<br>if(min>a[i]){<br>min=a[i];<br>}}<br>printf(&#10077Minimum element in Array is %d &#10078,min);<br>}";
    messages.innerHTML += `<div class="message bot-message">
    <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
    </div>`;
    }
    else if(message.includes('Program to swap two numbers')) {
    const chatbotResponse = "void swap(int, int);<br>void main(){<br>int no1, no2;<br>printf(&#10077Enter the 2 numbers&#10078);<br>scanf(&#10077%d%d&#10078,&no1,&no2);<br>printf(&#10077Numbers before swapping no1=%d and no2= %d&#10078,no1, no2);<br>swap(no1,no2);<br>}<br>void swap(int a, int b) <br>{int temp;<br>temp=a;<br>a=b;<br>b=temp;<br>printf(&#10077Numbers after swapping no1=%d and no2=%d&#10078,a,b);<br>}";
    messages.innerHTML += `<div class="message bot-message">
    <img src="./icons/chatbot.png" alt="bot icon"> <span>${chatbotResponse}</span>
    </div>`;
    }
});
