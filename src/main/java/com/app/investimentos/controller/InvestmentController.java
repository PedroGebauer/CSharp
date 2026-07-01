package com.app.investimentos.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Permite requisições do frontend local
public class InvestmentController {

    // 1. Cálculo de VF (Valor Futuro)
    @PostMapping("/vf")
    public Map<String, Object> calcularVF(@RequestBody Map<String, Double> dados) {
        double p = dados.get("valorInicial");
        double i = dados.get("taxaMensal") / 100;
        double n = dados.get("prazoMeses");
        double a = dados.get("aporteMensal");

        double vf = p * Math.pow(1 + i, n) + a * ((Math.pow(1 + i, n) - 1) / i);
        String formula = String.format("Fórmula: VF = P × (1 + i)^n + PMT × [((1 + i)^n - 1) / i] = %.2f × (1 + %.4f)^%.0f + %.2f × [((1 + %.4f)^%.0f - 1) / %.4f]", 
            p, i, n, a, i, n, i);
        return Map.of("valorFuturo", vf, "formula", formula);
    }

    // 2. Cálculo de VP (Valor Presente)
    @PostMapping("/vp")
    public Map<String, Object> calcularVP(@RequestBody Map<String, Double> dados) {
        double pmt = dados.get("parcela");
        double i = dados.get("taxaMensal") / 100;
        double n = dados.get("prazoMeses");

        double vp = pmt * ((1 - Math.pow(1 + i, -n)) / i);
        String formula = String.format("Fórmula: VP = PMT × [(1 - (1 + i)^-n) / i] = %.2f × [(1 - (1 + %.4f)^-%.0f) / %.4f]", 
            pmt, i, n, i);
        return Map.of("valorPresente", vp, "formula", formula);
    }

    // 3. Estimativa de Imóvel (Simulação de IA / Região)
    @PostMapping("/estimativa-imovel")
    public Map<String, Object> estimarImovel(@RequestBody Map<String, Object> dados) {
        double area = Double.parseDouble(dados.get("area").toString());
        String regiao = dados.get("regiao").toString();
        
        // Simulação de consulta a modelo de IA ou base de dados
        double valorM2 = regiao.equalsIgnoreCase("centro") ? 8500.0 : 4500.0;
        double valorEstimado = area * valorM2;
        
        return Map.of(
            "mensagem", "Análise de IA baseada na região " + regiao,
            "valorEstimado", valorEstimado
        );
    }

    // 4 e 5. Resgate e Extrato (Mock em memória para fins didáticos)
    private List<Map<String, Object>> extratoResgates = new ArrayList<>();
    private double saldoAtual = 50000.0; // Saldo fictício inicial

    @PostMapping("/resgate")
    public Map<String, Object> realizarResgate(@RequestBody Map<String, Double> dados) {
        double valorResgate = dados.get("valor");
        if (valorResgate > saldoAtual) {
            return Map.of("erro", "Saldo insuficiente");
        }
        saldoAtual -= valorResgate;
        
        Map<String, Object> registro = new HashMap<>();
        registro.put("data", new Date().toString());
        registro.put("valor", valorResgate);
        extratoResgates.add(registro);

        return Map.of("mensagem", "Resgate realizado", "novoSaldo", saldoAtual);
    }

    @GetMapping("/extrato")
    public List<Map<String, Object>> obterExtrato() {
        return extratoResgates;
    }
}
