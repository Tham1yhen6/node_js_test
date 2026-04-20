const http=require('http')
const {navbar}=require('./components/navbar')

const server=http.createServer((req,res)=>{
  res.writeHead(200,{'Content-Type':'text/html'})
  if(req.url==='/'){
    return res.end(`
      ${navbar()}
      <h1>Home Page</h1>
      <p>Welcome to our home page</p>
    `)
  }
  if(req.url==='/about'){
    return res.end(`
      ${navbar()}
      <h1>About Page</h1>
      <p>This is the about page.</p>
    `)
  }
  res.end(`
    <h1>Oops!</h1>
    <p>We can't seem to find the page you are looking for</p>
    <a href="/">back home</a>
  `)
})

server.listen(5000)