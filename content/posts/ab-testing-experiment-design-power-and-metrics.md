+++
title = 'A/B Testing: Experiment Design, Power, and Metrics'
date = 2026-12-12T00:00:00+01:00
draft = false
description = 'Review notes on A/B test design, causal assumptions, interim decisions, multiple testing, power, sample size, and metric sensitivity.'
tags = ['Statistics', 'A/B Testing', 'Experimentation', 'Review Notes']
ShowToc = true
+++

## Effect, Significance, and the Rollout Decision

In a randomized A/B test, control group A receives the current version, while treatment group B receives the change. For a metric defined per unit of analysis:

$$
\delta=\mu_B-\mu_A,\qquad
\hat\delta=\bar X_B-\bar X_A.
$$

| Quantity | Meaning |
| :--- | :--- |
| True effect $\delta$ | Unknown difference between population means |
| Estimate $\hat\delta$ | Random difference between sample means |
| MDE (minimum detectable effect) | Effect for which the design is intended to provide the specified power |
| Practical significance threshold $\delta_{\min}$ | Smallest change that justifies rollout given costs and constraints |

The MDE and the practical significance threshold can be set equal, but they are different concepts. Having 80% power at the MDE does not guarantee detection of that effect or any smaller one.

**Statistical significance:** reject $H_0$ when $p\le\alpha$, within the chosen model and procedure. A p-value is the probability of a test statistic at least as extreme under the null model; it is not the probability that $H_0$ is true or that the effect arose by chance.

**Practical significance:** compare the estimate and confidence interval with the expected benefit, costs, and potential harm. To establish that the effect exceeds a threshold, one can test

$$
H_0:\delta\le\delta_{\min},\qquad H_1:\delta>\delta_{\min}.
$$

Rejecting $\delta=0$ does not by itself establish that the effect exceeds $\delta_{\min}$. Failure to reject a zero effect establishes neither equivalence nor practical insignificance.

**Specify before launch:** the target population and metrics, the direction of the hypotheses, the error level and multiple-testing procedure, the MDE and practical significance threshold, the randomization unit, traffic allocation, sample size, duration, and interim decision rules. Duration must account for seasonality, metric maturation, and novelty effects; one full week does not guarantee adequate power or a stable result.

## Design and the Limits of Causal Inference

Randomization concerns **treatment assignment**. Independence of outcomes, the absence of unwanted interference, and generalizability require separate justification. Assignment must be consistent with the unit of analysis: repeated events from one user do not become independent users.

| Issue | What to account for |
| :--- | :--- |
| Self-selection and incomplete coverage | A large sample does not eliminate selection bias |
| Unrepresentative audience | A valid comparison among participants does not guarantee generalization to the entire target population |
| Heterogeneous units | Blocks or pairs based on pretreatment characteristics, randomization within blocks, and appropriate adjustment |
| Paired observations and order | Paired analysis, randomized order, and carryover from the previous condition |
| Novelty, seasonality, and changes over time | Comparable observation periods and a design matching the target effect horizon |
| Overlapping experiments | Compatible assignments and consideration of possible interactions |

For a staged rollout with a holdout, specify the stage rules and final analysis in advance. Testing the same data again after increasing the traffic allocation does not automatically preserve the properties of an ordinary test with a fixed sample size.

### Clusters and Offline Experiments

If treatment is assigned to a store or school, the independent assignment units are those **clusters**. A large number of transactions or students within them does not replace an adequate number of stores or schools.

Use an analysis of cluster aggregates, justified cluster-robust standard errors, or randomization-based inference following the actual assignment scheme. Weights and aggregation must match the target effect. With few clusters, standard cluster asymptotics may be inaccurate; power planning accounts for cluster sizes and within-cluster dependence.

### Observational Data and Regression

A **natural experiment** uses an external treatment-assignment mechanism for which identifying assumptions are justified. The inability to run an A/B test does not make an observational study a natural experiment. Matching on observed characteristics does not automatically eliminate unobserved confounding.

For the simple linear model

$$
Y_i=\beta_0+\beta_1X_i+\varepsilon_i,\qquad E[\varepsilon_i\mid X_i]=0
$$

with i.i.d. observations, the required moments, and a full-rank design, the OLS estimator is unbiased. Consistency requires conditions ensuring convergence of sample moments and identification. Efficiency within the class of linear unbiased estimators additionally relies on the Gauss–Markov assumptions, including homoskedasticity and uncorrelated errors.

The test $H_0:\beta_1=0$ concerns a model coefficient. A causal interpretation requires a justified design or additional identifying assumptions; adding controls does not by itself provide them. Standard errors must account for heteroskedasticity and dependence. Exact conventional $t$-tests require the additional assumptions of a normal homoskedastic model.

## A/A Checks and Interim Decisions

In an A/A test, both groups receive the same version. Its purpose is to check the statistical procedure and infrastructure under a null treatment effect.

A single significant A/A result **does not prove a malfunction**: with exact continuous calibration at $\alpha=0.05$, about 5% of repetitions will be significant. Discrete tests may be conservative. A single failure to reject does not establish that the system works correctly either.

Across a series of A/A tests or simulations, examine the false-rejection rate and its uncertainty, the p-value distribution allowing for discreteness, agreement between group sizes and planned allocation (sample ratio mismatch, SRM), and logging. Account separately for dependence across repetitions and multiple metrics. An A/A check does not measure power under a real treatment effect or establish a metric's usefulness.

**Peeking:** stopping at the first $p\le\alpha$, extending the experiment until significance, or selecting favorable metrics from the results changes the procedure and can invalidate Type I error control. Merely viewing the data without changing the analysis or stopping rules does not do this.

Analysis options include:

- a test with a fixed sample size and a prespecified analysis rule;
- a group sequential design with $\alpha$ spending;
- appropriate anytime-valid p-values or confidence sequences.

Multi-armed bandits adapt traffic allocation, for example to maximize cumulative reward. Such a strategy does not by itself make ordinary p-values valid under adaptive data collection and stopping. Exploratory findings after inspecting the data are separated from confirmatory analysis and validated independently or with suitable methods accounting for selection.

## Multiple Testing: FWER and FDR

Let $m$ be the number of hypotheses, $m_0$ the number of true nulls, $R$ the number of rejections, and $V$ the number of false rejections. Then

$$
\operatorname{FWER}=P(V>0),\qquad
\operatorname{FDR}=E\left[\frac{V}{\max(R,1)}\right].
$$

When $R=0$, the false discovery proportion is defined as zero. FDR bounds the **expected proportion across repetitions**, not the fraction of errors in every realized list.

For any procedure, $\operatorname{FDR}\le\operatorname{FWER}$. If all null hypotheses are true, every discovery is false, so $\operatorname{FDR}=\operatorname{FWER}$.

If false-rejection events for the $m_0$ true nulls are independent and each has actual probability $\alpha$, then

$$
\operatorname{FWER}=1-(1-\alpha)^{m_0}.
$$

For two true nulls and $\alpha=0.05$, this gives $0.0975$. Under dependence, the product-of-probabilities calculation does not apply. Individual tests may have valid levels even when the family-wise error probability exceeds $\alpha$.

### Bonferroni and Holm: FWER Control

**Bonferroni:** test each of the $m$ hypotheses using $p_j\le\alpha/m$. By the union bound,

$$
\operatorname{FWER}\le\sum_{j\in I_0}\frac{\alpha}{m}
=\frac{m_0\alpha}{m}\le\alpha.
$$

Here, $I_0$ is the set of true null hypotheses. Valid individual p-values are required; independence is not. More stringent thresholds can reduce power.

**Holm:** sort $p_{(1)}\le\dots\le p_{(m)}$ and compare sequentially:

$$
p_{(j)}\le\frac{\alpha}{m-j+1}.
$$

Reject hypotheses until the first failed comparison; stop there and do not reject any remaining hypotheses. FWER control holds under arbitrary dependence among valid p-values. Holm rejects at least as many hypotheses as ordinary Bonferroni, although their results may coincide.

### BH and BY: FDR Control

For a target FDR of $q$, the **Benjamini–Hochberg (BH)** procedure sorts the p-values and finds

$$
k^*=\max\left\{k:p_{(k)}\le\frac{kq}{m}\right\}.
$$

If such an index exists, reject **all** hypotheses ranked $1,\ldots,k^*$. If the set is empty, reject none. Lower ranks do not need to pass their own thresholds again: this is a step-up procedure, unlike Holm.

BH controls FDR under independence or suitable positive dependence (PRDS). **Benjamini–Yekutieli (BY)** replaces $q$ with

$$
\frac{q}{c_m},\qquad c_m=\sum_{j=1}^m\frac1j,
$$

allowing FDR control under arbitrary dependence among valid p-values, usually at a cost in power. Adjustments do not repair invalid individual tests or unjustified data selection. Define the family of comparisons and the error-control objective consistently with the task.

**Joint tests:** ANOVA tests overall equality of means, but does not identify which pairs differ. Subsequent comparisons require their own error control. Classical exact ANOVA assumes independent normal errors with a common variance; Bartlett's test compares variances of independent normal samples and is sensitive to nonnormality. A likelihood ratio test requires the appropriate model and regularity conditions.

## Power and Sample Size

For a test of level $\alpha$ and parameter $\theta$:

$$
\sup_{\theta\in\Theta_0}P_\theta(H_0\text{ rejected})\le\alpha,
\qquad
\beta(\theta)=P_\theta(H_0\text{ not rejected}),\quad\theta\in\Theta_1,
$$

$$
\operatorname{Power}(\theta)=1-\beta(\theta).
$$

Power is specified at a **particular alternative**. The rule “never reject” achieves zero Type I error, but also has zero power. In ordinary models with overlapping distributions, freedom from both types of error cannot be guaranteed with a finite sample.

Below, $z_q=\Phi^{-1}(q)$ is a standard normal quantile. The formulas are approximations for ordinary tests with fixed sample sizes; sequential analysis, multiplicity, unequal group sizes, and clustering require corresponding planning.

### Two Independent Means

For two groups of equal size $n$, a common variance $\sigma^2$, a two-sided test, and a planned effect $\delta$:

$$
n\approx\frac{2\sigma^2(z_{1-\alpha/2}+z_{1-\beta})^2}{\delta^2}.
$$

This is the sample size **per group**, for a total of $2n$. Other things being equal, halving the MDE approximately quadruples the required sample size. For a one-sided test, use $z_{1-\alpha}$; specify the direction before inspecting the effect.

### Two Independent Proportions

Suppose planning assumes $p_A=p_0$, $p_B=p_a>p_0$, $\delta=p_a-p_0$, and $n_A=n_B=n$. Let $\bar p=(p_0+p_a)/2$. The standard approximation for a two-sided test is

$$
n\approx\frac{\left[
z_{1-\alpha/2}\sqrt{2\bar p(1-\bar p)}
+z_{1-\beta}\sqrt{p_0(1-p_0)+p_a(1-p_a)}
\right]^2}{(p_a-p_0)^2}.
$$

The formula uses the pooled variance to approximate the rejection boundary and separate variances under the alternative; the opposite tail's contribution to power is approximately omitted. With $p_0=0.10$, $p_a=0.12$, $\alpha=0.05$, and power $0.80$, this gives approximately **3,841 observations per group**. An increase from 10% to 12% is $+2$ percentage points and $+20\%$ relative to baseline.

In the actual test, unknown probabilities are not treated as observed values. Use random sample proportions and a pooled estimate:

$$
\hat p_{\mathrm{pool}}=\frac{n_A\hat p_A+n_B\hat p_B}{n_A+n_B},\qquad
Z=\frac{\hat p_B-\hat p_A}
{\sqrt{\hat p_{\mathrm{pool}}(1-\hat p_{\mathrm{pool}})(1/n_A+1/n_B)}}.
$$

Under $H_0:p_A=p_B$, the normal approximation requires independent groups, i.i.d. Bernoulli observations within each group, and sufficiently large expected counts of successes and failures.

### One Proportion Against a Known Constant

If only one probability is estimated and $p_0$ is fixed and known, then for a right-sided test with planned $p_a>p_0$:

$$
n\approx\left[
\frac{z_{1-\alpha}\sqrt{p_0(1-p_0)}
+z_{1-\beta}\sqrt{p_a(1-p_a)}}{p_a-p_0}
\right]^2.
$$

For a two-sided version, substituting $z_{1-\alpha/2}$ gives a similar approximation when the opposite tail contributes little. This formula does not account for estimating a probability in a second group and is unsuitable for an ordinary two-sample A/B test. A baseline proportion estimated from a finite historical sample is not a known constant without uncertainty.

Round the calculated $n$ upward, but this only removes rounding error. Actual power depends on the quality of the approximation and the planning parameters; when necessary, check it with an exact calculation or simulation of the entire procedure.

After the experiment, it is valid to assess the sensitivity of the realized design to a prespecified or externally justified effect. Substituting the observed difference into observed power provides no independent confirmation of the result and does not establish whether a Type II error occurred. Interpret the outcome using the effect estimate, confidence interval, and practical significance threshold.

## Metrics and Data Transformations

| Role | Purpose |
| :--- | :--- |
| Core / North Star | Reflect the product's long-term value |
| Experiment target metric | Assess the expected change in a particular test |
| Guardrail metric | Monitor unacceptable deterioration in important outcomes |

Key properties are alignment with goals, interpretable directionality, sensitivity to relevant treatments, and reliable measurement. More sessions, clicks, or time spent in the service do not always imply greater user value.

**Proxies:** an observed association with profit does not guarantee that treatment effects have the same direction. Validate proxies using experiments and complement them with financial and guardrail metrics.

**Sensitivity:** the effect relative to its standard error matters. For independent groups:

$$
\operatorname{se}(\hat\delta)=
\sqrt{\frac{\sigma_A^2}{n_A}+\frac{\sigma_B^2}{n_B}},\qquad
\frac{\lvert\delta\rvert}{\operatorname{se}(\hat\delta)}.
$$

Rescaling to $Y=100X$ multiplies the effect and standard error by 100, preserving the power of the corresponding test. Lower variance alone does not establish greater sensitivity. Financial metrics are often variable, but are not automatically insensitive.

**Nonlinear transformations** can change the parameter being tested: in general, $E[\log X]\ne\log E[X]$. Testing the mean of the logarithm is not testing the original mean; logarithms require positive data. Medians and quantiles also define different target parameters, and their precision requires an appropriate estimation method.

**CUPED and stratification** can reduce standard errors under their respective assumptions. Use appropriate pretreatment characteristics for adjustment and cohort definition; selecting on behavior already affected by treatment can introduce bias. Specify the method and target effect consistently with the design.

The **seasonal difference** for monthly data is

$$
\Delta_{12}X_t=X_t-X_{t-12}.
$$

This compares the same month in consecutive years. It differs from a month-to-month difference, a ratio, a relative change, and applying ordinary first differencing twelve times. Removal of seasonality or trend is not guaranteed. Regression adjustment and STL likewise require a suitable model and consistency with the experimental objective.

A/A calibration, power under alternatives, and a metric's business relevance are distinct properties; assess each separately.
