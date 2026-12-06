import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, TextInput, Pressable, ScrollView, KeyboardAvoidingView, Platform, StyleSheet, AccessibilityInfo,
} from 'react-native';
import * as Auth from './auth';

// Tela de entrada: criar conta, entrar, continuar ou jogar sem conta.
// Toda a tela é acessível a leitor de tela: campos com rótulo e dica, erros anunciados por voz,
// botão para mostrar a senha e foco que segue a ordem de leitura.
export default function AuthScreen({ onReady }) {
  const configured = true;
  const [mode, setMode] = useState('loading'); // loading | login | signup | welcome
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [user, setUser] = useState(null);
  const [offline, setOffline] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [recQ, setRecQ] = useState(null);
  const [step, setStep] = useState(1);
  const passRef = useRef(null);
  const pass2Ref = useRef(null);

  function tell(text) {
    setMsg(text);
    if (text) { try { AccessibilityInfo.announceForAccessibility(text); } catch (e) {} }
  }

  useEffect(() => {
    let alive = true;
    (async () => {
      const r = configured ? await Auth.restore() : null;
      if (!alive) return;
      if (r && r.user) { setUser(r.user); setOffline(!!r.offline); setMode('loading'); await proceed(r.user); }
      else setMode('login');
    })();
    return () => { alive = false; };
  }, []);

  async function proceed(u) {
    setBusy(true);
    tell('Carregando o seu jogo...');
    const info = await Auth.chooseSave(u);
    setBusy(false);
    onReady({ user: u, save: info.save, note: info.note });
  }

  async function submit() {
    if (busy) return;
    const em = email.trim();
    if (em.length < 3) { tell('O nome precisa ter pelo menos 3 letras.'); return; }
    if (password.length < 6) { tell('A senha precisa ter pelo menos 6 caracteres.'); return; }
    if (mode === 'signup' && password !== password2) { tell('As duas senhas não são iguais. Digite de novo.'); return; }
    if (mode === 'signup' && (question.trim().length < 3 || answer.trim().length < 2)) { tell('Preencha a pergunta de segurança e a resposta. Elas servem para recuperar a senha se você esquecer.'); return; }
    setBusy(true);
    tell(mode === 'signup' ? 'Criando a sua conta...' : 'Entrando...');
    const r = mode === 'signup' ? await Auth.signUp(em, password, question, answer) : await Auth.signIn(em, password);
    setBusy(false);
    if (!r.ok) { tell(r.error); return; }
    setPassword(''); setPassword2(''); setAnswer('');
    await proceed(r.user);
  }

  async function otherAccount() {
    await Auth.signOut();
    setUser(null); setOffline(false); setMode('login'); tell('');
  }

  function playGuest() {
    if (busy) return;
    Auth.loadLocal('guest').then(save => onReady({ user: null, save, note: '' }));
  }

  function switchMode(m) { setMode(m); tell(''); setPassword2(''); setStep(1); setAnswer(''); setQuestion(''); setRecQ(null); }

  async function forgotNext() {
    if (busy) return;
    if (email.trim().length < 3) { tell('Digite o seu nome de usuário.'); return; }
    const r = await Auth.getRecovery(email);
    if (!r.ok) { tell(r.error); return; }
    setRecQ(r.question); setStep(2);
    tell(r.question ? 'A sua pergunta de segurança é: ' + r.question : 'Esta conta foi criada sem pergunta de segurança. Escolha uma agora, junto com a nova senha.');
  }
  async function forgotDone() {
    if (busy) return;
    if (password.length < 6) { tell('A nova senha precisa ter pelo menos 6 caracteres.'); return; }
    if (password !== password2) { tell('As duas senhas não são iguais. Digite de novo.'); return; }
    if (recQ && answer.trim().length < 1) { tell('Digite a resposta da pergunta de segurança.'); return; }
    if (!recQ && (question.trim().length < 3 || answer.trim().length < 2)) { tell('Escolha uma pergunta de segurança e a resposta.'); return; }
    setBusy(true); tell('Trocando a senha...');
    const r = recQ ? await Auth.resetPassword(email, answer, password) : await Auth.resetPassword(email, '', password, question, answer);
    setBusy(false);
    if (!r.ok) { tell(r.error); return; }
    setPassword(''); setPassword2(''); setAnswer('');
    tell('Senha trocada com sucesso.');
    await proceed(r.user);
  }

  if (mode === 'loading') {
    return (
      <View style={styles.root}>
        <Text style={styles.title} accessibilityRole="header">CIDADE LIVRE</Text>
        <Text style={styles.text} accessibilityLiveRegion="polite">Carregando...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.title} accessibilityRole="header">CIDADE LIVRE</Text>
        <Text style={styles.text}>
          As contas e o progresso ficam salvos só neste aparelho. Mundo aberto visto de cima. Roube carros, fuja da polícia, cumpra missões e vire o dono da cidade.
          Com leitor de tela ligado, o jogo usa botões de direção e anuncia tudo por voz.
        </Text>

        {mode === 'welcome' && (
          <View style={styles.card}>
            <Text style={styles.h2} accessibilityRole="header">Bem-vinda de volta</Text>
            <Text style={styles.text}>Conta neste aparelho: {user ? user.name : ''}</Text>
            <Btn primary label="Continuar jogando" hint="Carrega o seu progresso salvo e começa o jogo" disabled={busy} onPress={() => proceed(user)} />
            <Btn label="Usar outra conta" hint="Sai desta conta para entrar com outra ou criar uma nova" disabled={busy} onPress={otherAccount} />
          </View>
        )}

        {(mode === 'login' || mode === 'signup') && configured && (
          <View style={styles.card}>
            <Text style={styles.h2} accessibilityRole="header">{mode === 'signup' ? 'Criar conta' : 'Entrar'}</Text>
            <Text style={styles.label}>Nome de usuário</Text>
            <TextInput
              style={styles.input} value={email} onChangeText={setEmail}
              accessibilityLabel="Nome de usuário" accessibilityHint="Digite o nome da sua conta"
              autoCapitalize="none" autoCorrect={false}
              autoComplete="username" textContentType="username" returnKeyType="next"
              onSubmitEditing={() => passRef.current && passRef.current.focus()}
            />
            <Text style={styles.label}>Senha</Text>
            <TextInput
              ref={passRef} style={styles.input} value={password} onChangeText={setPassword}
              accessibilityLabel="Senha" accessibilityHint={mode === 'signup' ? 'Escolha uma senha com pelo menos 6 caracteres' : 'Digite a sua senha'}
              secureTextEntry={!show} autoCapitalize="none" autoCorrect={false}
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              textContentType={mode === 'signup' ? 'newPassword' : 'password'}
              returnKeyType={mode === 'signup' ? 'next' : 'go'}
              onSubmitEditing={() => (mode === 'signup' ? pass2Ref.current && pass2Ref.current.focus() : submit())}
            />
            {mode === 'signup' && (
              <>
                <Text style={styles.label}>Repetir a senha</Text>
                <TextInput
                  ref={pass2Ref} style={styles.input} value={password2} onChangeText={setPassword2}
                  accessibilityLabel="Repetir a senha" accessibilityHint="Digite a mesma senha de novo"
                  secureTextEntry={!show} autoCapitalize="none" autoCorrect={false}
                  autoComplete="new-password" textContentType="newPassword" returnKeyType="go"
                  onSubmitEditing={submit}
                />
              </>
            )}
            {mode === 'signup' && (
              <>
                <Text style={styles.label}>Pergunta de segurança</Text>
                <TextInput
                  style={styles.input} value={question} onChangeText={setQuestion}
                  accessibilityLabel="Pergunta de segurança" accessibilityHint="Escreva uma pergunta que só você sabe responder, por exemplo: nome do meu primeiro bicho de estimação"
                  autoCorrect={false}
                />
                <Text style={styles.label}>Resposta da pergunta de segurança</Text>
                <TextInput
                  style={styles.input} value={answer} onChangeText={setAnswer}
                  accessibilityLabel="Resposta da pergunta de segurança" accessibilityHint="Você vai usar esta resposta se esquecer a senha"
                  autoCapitalize="none" autoCorrect={false}
                />
              </>
            )}
            <Pressable
              style={styles.switchRow} accessibilityRole="switch" accessibilityLabel="Mostrar a senha"
              accessibilityHint="Mostra os caracteres da senha para você conferir"
              accessibilityState={{ checked: show }} onPress={() => setShow(v => !v)}
            >
              <Text style={styles.text}>{show ? '☑' : '☐'} Mostrar a senha</Text>
            </Pressable>

            <Btn
              primary label={mode === 'signup' ? 'Criar conta' : 'Entrar'} disabled={busy} onPress={submit}
              hint={mode === 'signup' ? 'Cria a conta neste aparelho e começa o jogo' : 'Entra na sua conta e carrega o seu progresso'}
            />
            {mode === 'login'
              ? <Btn label="Não tenho conta. Criar conta" hint="Mostra o formulário de cadastro" disabled={busy} onPress={() => switchMode('signup')} />
              : <Btn label="Já tenho conta. Entrar" hint="Volta para o formulário de login" disabled={busy} onPress={() => switchMode('login')} />}
            {mode === 'login' && <Btn label="Esqueci a senha" hint="Recupera o acesso com a pergunta de segurança" disabled={busy} onPress={() => switchMode('forgot')} />}
          </View>
        )}

        {mode === 'forgot' && (
          <View style={styles.card}>
            <Text style={styles.h2} accessibilityRole="header">Esqueci a senha</Text>
            <Text style={styles.label}>Nome de usuário</Text>
            <TextInput
              style={styles.input} value={email} onChangeText={setEmail} editable={step === 1}
              accessibilityLabel="Nome de usuário" accessibilityHint="Digite o nome da conta que quer recuperar"
              autoCapitalize="none" autoCorrect={false} returnKeyType="go" onSubmitEditing={forgotNext}
            />
            {step === 1 && <Btn primary label="Continuar" hint="Mostra a sua pergunta de segurança" disabled={busy} onPress={forgotNext} />}
            {step === 2 && (
              <>
                {recQ
                  ? <Text style={styles.text} accessibilityRole="text">Pergunta de segurança: {recQ}</Text>
                  : (
                    <>
                      <Text style={styles.text}>Esta conta não tem pergunta de segurança. Como ela só existe neste aparelho, escolha uma agora.</Text>
                      <Text style={styles.label}>Nova pergunta de segurança</Text>
                      <TextInput style={styles.input} value={question} onChangeText={setQuestion} accessibilityLabel="Nova pergunta de segurança" autoCorrect={false} />
                    </>
                  )}
                <Text style={styles.label}>{recQ ? 'Resposta' : 'Resposta da nova pergunta'}</Text>
                <TextInput style={styles.input} value={answer} onChangeText={setAnswer} accessibilityLabel={recQ ? 'Resposta da pergunta de segurança' : 'Resposta da nova pergunta de segurança'} autoCapitalize="none" autoCorrect={false} />
                <Text style={styles.label}>Nova senha</Text>
                <TextInput style={styles.input} value={password} onChangeText={setPassword} accessibilityLabel="Nova senha" accessibilityHint="Pelo menos 6 caracteres" secureTextEntry={!show} autoCapitalize="none" autoCorrect={false} />
                <Text style={styles.label}>Repetir a nova senha</Text>
                <TextInput style={styles.input} value={password2} onChangeText={setPassword2} accessibilityLabel="Repetir a nova senha" secureTextEntry={!show} autoCapitalize="none" autoCorrect={false} returnKeyType="go" onSubmitEditing={forgotDone} />
                <Pressable style={styles.switchRow} accessibilityRole="switch" accessibilityLabel="Mostrar a senha" accessibilityState={{ checked: show }} onPress={() => setShow(v => !v)}>
                  <Text style={styles.text}>{show ? '☑' : '☐'} Mostrar a senha</Text>
                </Pressable>
                <Btn primary label="Trocar a senha e entrar" hint="Define a nova senha e carrega o seu progresso" disabled={busy} onPress={forgotDone} />
              </>
            )}
            <Btn label="Voltar para Entrar" disabled={busy} onPress={() => switchMode('login')} />
          </View>
        )}

        {!!msg && <Text style={styles.msg} accessibilityRole="alert">{msg}</Text>}

        <Btn
          label="Jogar sem conta"
          hint="Começa agora. O progresso fica salvo só neste aparelho, e você pode criar uma conta depois pelo menu"
          disabled={busy} onPress={playGuest}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Btn({ label, hint, onPress, primary, disabled }) {
  return (
    <Pressable
      style={[styles.btn, primary && styles.btnPrimary, disabled && styles.btnDisabled]}
      accessibilityRole="button" accessibilityLabel={label} accessibilityHint={hint}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled} onPress={onPress}
    >
      <Text style={[styles.btnText, primary && styles.btnTextPrimary]} maxFontSizeMultiplier={1.4}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0a0d12', justifyContent: 'center' },
  scroll: { padding: 20, paddingTop: 48, paddingBottom: 40 },
  title: { color: '#ffcc33', fontSize: 30, fontWeight: '800', textAlign: 'center', marginBottom: 10 },
  h2: { color: '#fff', fontSize: 20, fontWeight: '700', marginBottom: 8 },
  text: { color: '#d0d4da', fontSize: 15, lineHeight: 22, marginBottom: 10 },
  card: { backgroundColor: '#15181d', borderColor: '#3a3f48', borderWidth: 1, borderRadius: 14, padding: 16, marginVertical: 12 },
  label: { color: '#fff', fontSize: 15, fontWeight: '600', marginTop: 6, marginBottom: 4 },
  input: {
    backgroundColor: '#22262e', color: '#fff', borderColor: '#4a505c', borderWidth: 1, borderRadius: 10,
    paddingHorizontal: 12, paddingVertical: 12, fontSize: 17, minHeight: 50,
  },
  switchRow: { minHeight: 48, justifyContent: 'center', marginTop: 8 },
  msg: { color: '#ffd9a0', backgroundColor: '#2a2216', borderRadius: 10, padding: 12, fontSize: 15, lineHeight: 22, marginVertical: 8 },
  btn: {
    minHeight: 52, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 14,
    backgroundColor: '#22262e', borderWidth: 1, borderColor: '#4a505c', marginTop: 10,
  },
  btnPrimary: { backgroundColor: '#ffcc33', borderColor: '#ffcc33' },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700', textAlign: 'center' },
  btnTextPrimary: { color: '#111' },
});
