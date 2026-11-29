// Offline decision model. No accounts, requests or external targets.
const roles = {reader: 'Lecture', finance: 'Finance', manager: 'Responsable'};
const actions = {read: 'Consulter', approve: 'Approuver'};
function decide(c, revised) {
  if (!c.active) return [false, 'Compte suspendu'];
  if (!Object.hasOwn(roles,c.role) || !Object.hasOwn(actions,c.action))
    return [false,'Rôle ou opération inconnue'];
  if (revised && c.org !== c.owner) return [false,'Facture d’une autre société'];
  if (c.action === 'approve') {
    if (c.role !== 'manager') return [false,'Approbation réservée au responsable'];
    if (revised && c.self) return [false,'Séparation des fonctions'];
  }
  return [true, revised ? 'Conditions de la politique satisfaites' : 'Contrôle du rôle satisfait'];
}
// Contract maintained independently of the two implementations.
function expected(c) {
  const permitted = {reader:['read'],finance:['read'],manager:['read','approve']};
  return c.active && c.org === c.owner && Object.hasOwn(permitted,c.role) &&
    permitted[c.role].includes(c.action) && !(c.self && c.action === 'approve');
}
function assess(c) {
  const [before,oldRule]=decide(c,false), [after,newRule]=decide(c,true);
  return {...c,expected:expected(c),before,oldRule,after,newRule};
}
function suite(){
  const cases=[];
  for(const org of ['Atlas','Rif']) for(const owner of ['Atlas','Rif'])
  for(const role of Object.keys(roles)) for(const action of Object.keys(actions))
  for(const active of [true,false]) for(const self of [false,true])
    cases.push(assess({org,owner,role,action,active,self}));
  return cases;
}
if(typeof module!=='undefined') module.exports={suite,assess};
