using Microsoft.AspNetCore.Mvc;

namespace DawesRollViewerAPI.Interface
{
    public interface IDawesRollViewerController
    {
        Task<IActionResult> GetIndianByID(int? IndianID, string TribeRelationship);
        Task<IActionResult> GetCherokeeIndianByID(int? IndianID, string TribeRelationship);
        Task<IActionResult> GetChoctawIndianByID(int? IndianID, string TribeRelationship);
        Task<IActionResult> GetChickasawIndianByID(int? IndianID, string TribeRelationship);
        Task<IActionResult> GetCreekIndianByID(int? IndianID, string TribeRelationship);
        Task<IActionResult> GetSeminoleIndianByID(int? IndianID, string TribeRelationship);
        Task<IActionResult> GetCatawbaIndianByID(int? IndianID, string TribeRelationship);
        Task<IActionResult> GetGuionMillerIndianByID(int? IndianID, string TribeRelationship);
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
