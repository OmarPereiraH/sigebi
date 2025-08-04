export default function ({ $auth, redirect }) {
  
  if ($auth.loggedIn) {
    if ($auth.user.isStaft) {
      return redirect('/dashboard/home');
    }
    else {
      return redirect('/supplier/home');
    }
  }
}