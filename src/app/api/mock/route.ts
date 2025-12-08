import data from '../../../../public/mock-data.json'

export async function GET() {
  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json' }
  })
}
