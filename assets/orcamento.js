(function () {
  "use strict";
  const form = document.getElementById("budget-calculator");
  const out = document.getElementById("budget-result");
  if (!form || !out) return;
  const money = value => new Intl.NumberFormat("pt-BR", {style:"currency",currency:"BRL"}).format(value);
  function calculate(income, essentials, currentDebt, reserve, installment) {
    if (![income, essentials, currentDebt, reserve, installment].every(v => Number.isFinite(v) && v >= 0) || income <= 0) return null;
    const before = income - essentials - currentDebt - reserve;
    const after = before - installment;
    return {before, after, percent: 100 * (currentDebt + installment) / income};
  }
  form.addEventListener("submit", event => {
    event.preventDefault();
    const ids = ["income","essentials","current-debt","reserve","installment"];
    const nums = ids.map(id => {
      const el = document.getElementById(id);
      return el.value.trim() === "" && id !== "income" ? 0 : Number(el.value);
    });
    const r = calculate(...nums);
    if (!r) {out.textContent = "Informe uma renda maior que zero e despesas não negativas."; return;}
    const messages = [
      "Saldo antes da nova parcela: " + money(r.before) + ".",
      "Saldo após a nova parcela: " + money(r.after) + ".",
      "Parcelas atuais e novas: " + r.percent.toLocaleString("pt-BR",{maximumFractionDigits:1}) + "% da renda líquida.",
      r.after < 0 ? "O orçamento informado ficaria negativo. Reavalie os gastos e a nova dívida." : r.after === 0 ? "Não sobraria margem para outras despesas além das informadas." : "O saldo positivo é apenas uma estimativa; confira despesas não previstas e as condições do contrato."
    ];
    out.replaceChildren(...messages.map(message => {const p=document.createElement("p");p.textContent=message;return p;}));
  });
  form.addEventListener("reset", () => {out.textContent="Preencha os valores para avaliar seu orçamento.";});
})();
