using Microsoft.AspNetCore.Mvc;

namespace DawesRollViewerAPI.Interface
{
    public interface IDawesRollViewerController
    {
        Task<IActionResult> GetIndianByID(int? IndianID);
        Task<IActionResult> GetCherokeeIndianByID(int? IndianID);
        Task<IActionResult> GetChoctawIndianByID(int? IndianID);
        Task<IActionResult> GetChickasawIndianByID(int? IndianID);
        Task<IActionResult> GetCreekIndianByID(int? IndianID);
        Task<IActionResult> GetSeminoleIndianByID(int? IndianID);
        Task<IActionResult> GetCatawbaIndianByID(int? IndianID);
        Task<IActionResult> GetGuionMillerIndianByID(int? IndianID);
        Task<IActionResult> GetAllIndians();
        Task<IActionResult> GetAllChoctawIndians();
        Task<IActionResult> GetAllCherokeeIndians();
        Task<IActionResult> GetAllCreekIndians();
        Task<IActionResult> GetAllChickasawIndians();
        Task<IActionResult> GetAllSeminoleIndians();
        Task<IActionResult> GetAllCatawbaIndians();
        Task<IActionResult> GetAllGuionMillerIndians();
    }
}
