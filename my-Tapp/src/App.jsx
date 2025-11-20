
import Section1 from './Components/Section1/Section1'
import Section2 from './Components/Section2/Section2'

const App = () => {

const users = [
{
  img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  color:'royalblue',
  intro:'',
  tag:'Satisfied',
},
{
  img:'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  color:'lightseagreen',
  intro:'',
  tag:'Underserved',
},
{
  img:'https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=1288&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  color:'orange',
  intro:'',
  tag:'Jasoos',
},
{
  img:'https://images.unsplash.com/photo-1507206130118-b5907f817163?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  color:'pink',
  intro:'',
  tag:'Banking',
},
{
  img:'https://media.istockphoto.com/id/1280950965/photo/portrait-of-a-businesswoman.jpg?s=2048x2048&w=is&k=20&c=OsRWrzqIZQbqbHrYBVgGs51OnuffYht5bWQHfFo3I6M=',
  color:'black',
  intro:'',
  tag:'Average',
}
]

  return (
    <div className='font-family: monospace;'>
      <Section1 users={users}/>
      <Section2 />
    </div>
  )
}

export default App