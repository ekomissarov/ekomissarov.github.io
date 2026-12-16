+++
title = 'Maximum Likelihood Estimation: Estimating a Proportion, a Mean, and a Variance'
date = 2026-12-16T00:00:00+01:00
draft = false
description = 'Deriving maximum likelihood estimates for Bernoulli and normal models, understanding variance bias, and checking when a maximum exists.'
tags = ['Statistics', 'Estimation', 'Review Notes']
ShowToc = true
+++

A natural way to estimate the proportion of users who make a purchase is to use the observed proportion in a sample. Similarly, the mean of a continuous variable can be estimated using the sample mean. These familiar formulas can be derived from a common principle: choose the parameters of a probability model that give the observed data the highest likelihood.

**Maximum likelihood estimation (MLE)** connects the structure of a model to the formula for an estimator. Two examples—the Bernoulli and normal distributions—show how this principle works, why derivatives are useful, and why an estimator obtained this way cannot automatically be assumed to be unbiased.

## What MLE Maximizes

Suppose the observations are independent and identically distributed, and their distribution is described by a model with an unknown parameter $\theta$:

$$
X_1,\dots,X_n\overset{\mathrm{i.i.d.}}{\sim}f(\cdot\mid\theta).
$$

Here, $f$ denotes a probability mass function for a discrete distribution or a probability density function for a continuous one. After observing the data $x_1,\dots,x_n$, we consider the **likelihood function**:

$$
L(\theta;x_1,\dots,x_n)=\prod_{i=1}^n f(x_i\mid\theta).
$$

The data are fixed, while the parameter varies. A maximum likelihood estimate is a value at which this function attains its global maximum over the parameter space $\Theta$:

$$
\hat\theta_{\mathrm{ML}}\in\operatorname*{arg\,max}_{\theta\in\Theta}L(\theta;x_1,\dots,x_n).
$$

The maximum may not be unique, or it may not exist at all. The likelihood is also not a probability distribution over $\theta$: a higher value of $L$ does not, by itself, assign a probability to the parameter being equal to a particular value.

For continuous data, the probability of observing any exact point is zero. We therefore maximize the **joint density**, rather than the probability of a particular set of values.

Calculations are usually easier with the log-likelihood:

$$
\ell(\theta)=\ln L(\theta)=\sum_{i=1}^n\ln f(x_i\mid\theta).
$$

Where the likelihood is positive, the logarithm is strictly increasing, so the maximizer is preserved. The product also becomes a sum, which is easier to differentiate.

## The Bernoulli Distribution: Why the Probability Estimate Equals the Observed Proportion

Consider $n$ users, each with one recorded outcome: whether they made a purchase. Assume that the outcomes are independent and that every user has the same probability of making a purchase:

$$
X_i\sim\operatorname{Bern}(p),\qquad p\in[0,1].
$$

An outcome of $X_i=1$ indicates a purchase; $X_i=0$ indicates no purchase. Let the number of purchases be

$$
k=\sum_{i=1}^n x_i.
$$

Each observed success has probability $p$, and each failure has probability $1-p$. The likelihood of the observed sequence is therefore

$$
L(p)=p^k(1-p)^{n-k}.
$$

If $0\lt k\lt n$, the maximum lies inside $(0,1)$. Taking the logarithm and differentiating gives

$$
\ell(p)=k\ln p+(n-k)\ln(1-p),
$$

$$
\ell'(p)=\frac{k}{p}-\frac{n-k}{1-p}.
$$

The equation $\ell'(p)=0$ yields

$$
k(1-p)=(n-k)p
\quad\Longrightarrow\quad
\boxed{\hat p_{\mathrm{ML}}=\frac{k}{n}=\bar x.}
$$

This is indeed the global maximum: on $(0,1)$,

$$
\ell''(p)=-\frac{k}{p^2}-\frac{n-k}{(1-p)^2}\lt 0,
$$

so the log-likelihood is strictly concave. When $0\lt k\lt n$, the likelihood is zero at both boundaries.

### The Boundaries of the Parameter Space

If there are no purchases, then $k=0$ and $L(p)=(1-p)^n$ is maximized at $p=0$. If every user makes a purchase, then $k=n$ and $L(p)=p^n$ is maximized at $p=1$.

Thus, the formula $\hat p=k/n$ also holds in boundary cases, where searching for a zero derivative inside $(0,1)$ does not apply. However, observing no successes in a sample does not prove that the true probability of success is zero.

### The Estimate and the Unknown Probability

If 64 out of 100 users make a purchase, the maximum likelihood estimate is $0.64$. This value comes from a particular sample. Collecting new data would change both the number of purchases and the estimate.

Under the assumed model,

$$
\mathbb E_p[\hat p]=p,\qquad
\operatorname{Var}_p(\hat p)=\frac{p(1-p)}{n}.
$$

The estimator is unbiased, and its variability decreases as $n$ grows. Unbiasedness means that the estimator has the correct mean across repeated samples; it does not mean that the estimate equals $p$ in every experiment.

## The Normal Distribution: Jointly Estimating the Mean and Variance

Now suppose we observe a continuous variable:

$$
X_1,\dots,X_n\overset{\mathrm{i.i.d.}}{\sim}\mathcal N(\mu,\sigma^2),
\qquad \mu\in\mathbb R,\quad\sigma^2>0.
$$

The parameter $\mu$ describes the center of the distribution, while $\sigma^2$ describes the spread of observations around it. Normality and independence are assumptions of the model.

The density of a single observation is

$$
f(x\mid\mu,\sigma^2)=\frac{1}{\sqrt{2\pi\sigma^2}}
\exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right).
$$

Independence makes the joint density equal to the product of the individual densities:

$$
L(\mu,\sigma^2)=(2\pi\sigma^2)^{-n/2}
\exp\left(-\frac{1}{2\sigma^2}\sum_{i=1}^n(x_i-\mu)^2\right).
$$

For convenience, write $v=\sigma^2$. Then

$$
\ell(\mu,v)=-\frac n2\ln(2\pi)-\frac n2\ln v
-\frac{1}{2v}\sum_{i=1}^n(x_i-\mu)^2.
$$

### Equations for the Estimates

The derivative with respect to the mean is

$$
\frac{\partial\ell}{\partial\mu}
=\frac1v\sum_{i=1}^n(x_i-\mu).
$$

Setting it to zero gives the candidate

$$
\boxed{\hat\mu_{\mathrm{ML}}=\bar x.}
$$

The derivative with respect to the variance is

$$
\frac{\partial\ell}{\partial v}
=-\frac{n}{2v}+\frac{1}{2v^2}\sum_{i=1}^n(x_i-\mu)^2.
$$

Substituting $\mu=\bar x$ and multiplying the equation by $2v^2>0$ gives

$$
-nv+\sum_{i=1}^n(x_i-\bar x)^2=0.
$$

If the observations are not all identical, we obtain the positive value

$$
\boxed{\hat\sigma^2_{\mathrm{ML}}=\frac1n\sum_{i=1}^n(x_i-\bar x)^2.}
$$

The maximum likelihood estimate of the standard deviation is $\hat\sigma_{\mathrm{ML}}=\sqrt{\hat\sigma^2_{\mathrm{ML}}}$: the square root is a one-to-one transformation of the positive parameter.

### Why This Is the Global Maximum

Zero derivatives alone are not sufficient. Define

$$
S=\sum_{i=1}^n(x_i-\bar x)^2.
$$

For any $\mu$, we have the decomposition

$$
\sum_{i=1}^n(x_i-\mu)^2=S+n(\mu-\bar x)^2.
$$

For a fixed $v$, the log-likelihood is therefore maximized at $\mu=\bar x$. After this substitution, we are left with a function of one parameter—the profile log-likelihood:

$$
\ell_{\mathrm{prof}}(v)=-\frac n2\ln(2\pi)-\frac n2\ln v-\frac{S}{2v}.
$$

Its derivative is

$$
\ell_{\mathrm{prof}}'(v)=\frac{S-nv}{2v^2}.
$$

When $S>0$, the function increases up to $v=S/n$ and decreases afterward. The pair $(\bar x,S/n)$ is therefore the unique global maximizer.

## Why the Variance MLE Divides by n, While the Unbiased Estimator Divides by n − 1

Under the normal model, the mean estimator is unbiased:

$$
\mathbb E[\hat\mu_{\mathrm{ML}}]=\mu.
$$

For the variance estimator, however, when $n\ge2$,

$$
\mathbb E[\hat\sigma^2_{\mathrm{ML}}]=\frac{n-1}{n}\sigma^2.
$$

The reason is that the center is estimated from the same data. The sample mean $\bar X$ minimizes the sum of squared deviations, so deviations from it are, on average, smaller than deviations from the true $\mu$. This is expressed by the identity

$$
\sum_{i=1}^n(X_i-\bar X)^2
=\sum_{i=1}^n(X_i-\mu)^2-n(\bar X-\mu)^2.
$$

The expected value of the first term on the right is $n\sigma^2$, and that of the second is $\sigma^2$. Hence, the expected sum of squared deviations from $\bar X$ is $(n-1)\sigma^2$.

The unbiased variance estimator is

$$
s^2=\frac{1}{n-1}\sum_{i=1}^n(x_i-\bar x)^2,
\qquad \mathbb E[s^2]=\sigma^2.
$$

The two divisors serve different purposes: $n$ results from maximizing the likelihood, while $n-1$ removes the bias. MLE does not guarantee unbiasedness.

For example, for the observations $(8,10,12)$,

$$
\bar x=10,\qquad S=8,\qquad
\hat\sigma^2_{\mathrm{ML}}=\frac83,\qquad s^2=4.
$$

The relative difference between the two estimates decreases as $n$ grows, since $s^2/\hat\sigma^2_{\mathrm{ML}}=n/(n-1)$ when $S>0$.

## When the Maximum Does Not Exist

If all observations equal the same number $c$, then $\bar x=c$ and $S=0$. At $\mu=c$, the likelihood is

$$
L(c,v)=(2\pi v)^{-n/2}.
$$

It grows without bound as $v\to0$, while $v=0$ is outside the parameter space of the ordinary normal distribution. There is therefore no finite maximizer. In particular, the joint MLE of unknown $\mu$ and $\sigma^2>0$ does not exist for a single observation.

This differs from the Bernoulli boundary case: there, $p=0$ and $p=1$ are allowed, and the maximum is attained at the boundary. Both the shape of the likelihood and the specified parameter space matter.

## What Determines the Interpretation of an Estimate

| Model | Unknown parameter | MLE | Property |
| :--- | :--- | :--- | :--- |
| Bernoulli | Success probability $p$ | $\bar X$ | Unbiased |
| Normal | Mean $\mu$ | $\bar X$ | Unbiased |
| Normal | Variance $\sigma^2$ | $n^{-1}\sum_i(X_i-\bar X)^2$ | Biased downward |

For the normal model, the joint MLEs in the table assume a positive sum of squared deviations. All properties refer to the stated probability models.

Finding a numerical maximum does not establish that the model is correct. If observations are dependent, the product of their individual probabilities or densities is generally no longer their joint likelihood. If normality does not hold, the formulas above can still be calculated, but their interpretation as maximum likelihood estimates under the true distribution must be reconsidered.

Maximum likelihood estimation identifies the parameters that best agree with the data within the chosen model. The precision, bias, and uncertainty of the estimator require separate analysis.
