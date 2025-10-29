import type { HoldingTrue, Context } from '../store'

export function evaluateCandidate(rhs: string, obs: HoldingTrue[], worlds: Context[]) {
  // TODO: Replace with real logic. This is just a placeholder heuristic.
  const charity = 0.7
  const lawlike = rhs.includes('2+2=4') ? 0.1 : 0.8
  const nonCoextensional = /(grass\s*is\s*green|cordate|renate)/i.test(rhs) ? 0.2 : 0.9
  return { lawlike, charity, nonCoextensional }
}
